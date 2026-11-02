import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { posts, pages } from "@/lib/db/schema";
import type { JSONContent } from "@tiptap/core";

/** Walk a Tiptap JSON tree and replace any link href that exactly matches
 * `fromPath` with `toPath`. Mutates in place; returns the number of links
 * changed. Only matches exact path strings — no prefix/glob matching, so
 * `/game-guides/rummy-joker-rules` is replaced but
 * `/game-guides/rummy-joker-rules-how-wild-cards-work-in-indian-rummy` is
 * left untouched. */
function walkAndReplace(node: JSONContent, fromPath: string, toPath: string): number {
  let count = 0;
  node.marks?.forEach((mark) => {
    if (mark.type === "link" && mark.attrs?.href === fromPath) {
      mark.attrs.href = toPath;
      count++;
    }
  });
  node.content?.forEach((child) => {
    count += walkAndReplace(child, fromPath, toPath);
  });
  return count;
}

/** After a redirect `fromPath → toPath` is created, scan all published posts
 * and pages for internal links to `fromPath` and rewrite them to `toPath`.
 * Runs in the background — caller does not need to await a result; errors
 * are logged but never thrown so the redirect itself always saves cleanly.
 *
 * Called automatically by createRedirect() in lib/actions/redirects.ts —
 * this is what prevents the "internal link → redirect → target" chain from
 * building up every time a slug is renamed. */
export async function healRedirectLinks(fromPath: string, toPath: string): Promise<void> {
  try {
    const allPosts = await db.query.posts.findMany();
    for (const post of allPosts) {
      if (!post.content) continue;
      const content = post.content as JSONContent;
      const changed = walkAndReplace(content, fromPath, toPath);
      if (changed > 0) {
        await db.update(posts).set({ content }).where(eq(posts.id, post.id));
      }
    }

    const allPages = await db.query.pages.findMany();
    for (const page of allPages) {
      if (!page.content) continue;
      const content = page.content as JSONContent;
      const changed = walkAndReplace(content, fromPath, toPath);
      if (changed > 0) {
        await db.update(pages).set({ content }).where(eq(pages.id, page.id));
      }
    }
  } catch (err) {
    console.error("[healRedirectLinks] Failed to heal internal links:", err);
  }
}
