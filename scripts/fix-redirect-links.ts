/**
 * One-time cleanup: rewrite every internal link in all posts and pages that
 * points to a redirect source path, replacing it with the redirect target.
 *
 * This fixes the backlog of links that accumulated before healRedirectLinks()
 * was integrated into createRedirect(). Going forward, every new redirect
 * auto-heals internal links at creation time.
 *
 * Usage:
 *   npx tsx scripts/fix-redirect-links.ts          # dry run — prints what would change
 *   npx tsx scripts/fix-redirect-links.ts --apply  # writes changes to DB
 */

import { db } from "@/lib/db";
import { posts, pages, redirects } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import type { JSONContent } from "@tiptap/core";

function walkAndReplace(
  node: JSONContent,
  redirectMap: Map<string, string>,
  findings: { from: string; to: string }[],
): void {
  node.marks?.forEach((mark) => {
    if (mark.type === "link" && typeof mark.attrs?.href === "string") {
      const href = mark.attrs.href as string;
      const target = redirectMap.get(href);
      if (target) {
        findings.push({ from: href, to: target });
        mark.attrs.href = target;
      }
    }
  });
  node.content?.forEach((child) => walkAndReplace(child, redirectMap, findings));
}

async function main() {
  const APPLY = process.argv.includes("--apply");

  const allRedirects = await db.select().from(redirects);
  const redirectMap = new Map(allRedirects.map((r) => [r.fromPath, r.toPath]));
  console.log(`Loaded ${allRedirects.length} redirects.\n`);

  let totalPostsFixed = 0;
  let totalPagesFixed = 0;
  let totalLinksFixed = 0;

  const allPosts = await db.query.posts.findMany();
  for (const post of allPosts) {
    if (!post.content) continue;
    const content = post.content as JSONContent;
    const before = JSON.stringify(content);
    const findings: { from: string; to: string }[] = [];
    walkAndReplace(content, redirectMap, findings);
    if (findings.length > 0) {
      console.log(`POST: "${post.title}" (${post.slug})`);
      findings.forEach((f) => console.log(`  ${f.from}  →  ${f.to}`));
      totalPostsFixed++;
      totalLinksFixed += findings.length;
      if (APPLY && JSON.stringify(content) !== before) {
        await db.update(posts).set({ content }).where(eq(posts.id, post.id));
        console.log(`  ✓ saved`);
      }
    }
  }

  const allPages = await db.query.pages.findMany();
  for (const page of allPages) {
    if (!page.content) continue;
    const content = page.content as JSONContent;
    const before = JSON.stringify(content);
    const findings: { from: string; to: string }[] = [];
    walkAndReplace(content, redirectMap, findings);
    if (findings.length > 0) {
      console.log(`PAGE: "${page.title}" (${page.slug})`);
      findings.forEach((f) => console.log(`  ${f.from}  →  ${f.to}`));
      totalPagesFixed++;
      totalLinksFixed += findings.length;
      if (APPLY && JSON.stringify(content) !== before) {
        await db.update(pages).set({ content }).where(eq(pages.id, page.id));
        console.log(`  ✓ saved`);
      }
    }
  }

  console.log("\n---");
  console.log(`Posts with broken links: ${totalPostsFixed}`);
  console.log(`Pages with broken links: ${totalPagesFixed}`);
  console.log(`Total internal links to fix: ${totalLinksFixed}`);
  if (!APPLY) {
    console.log("\nDry run only — pass --apply to write changes.");
  } else {
    console.log("\nAll changes applied.");
  }
  process.exit(0);
}

main();
