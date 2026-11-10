import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { eq, and, isNull } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { db } from "@/lib/db";
import { authors, auditLog } from "@/lib/db/schema";
import { verifyPublishToken } from "@/lib/publish/auth";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { invalidatePublicPaths } from "@/lib/cache/invalidate-public-paths";

export const runtime = "nodejs";

// Bearer-token auth, same as every other /api/ops/* route.
// PATCH /api/ops/author/[slug] — update bio, roleTitle, expertiseTags, and
// socialLinks for an existing author. Useful for E-E-A-T bio expansion
// without requiring an admin browser session.

type PatchBody = {
  bio?: string;
  roleTitle?: string;
  expertiseTags?: string[];
  socialLinks?: Record<string, string>;
};

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  if (!process.env.PUBLISH_API_TOKEN) {
    return NextResponse.json({ error: "PUBLISH_API_TOKEN not configured on server" }, { status: 500 });
  }
  if (!verifyPublishToken(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!checkRateLimit("publish-api")) {
    return NextResponse.json({ error: "Rate limit exceeded, try again shortly" }, { status: 429 });
  }

  const { slug } = await params;
  const body = (await request.json().catch(() => null)) as PatchBody | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const author = await db.query.authors.findFirst({
    where: and(eq(authors.slug, slug), isNull(authors.deletedAt)),
  });
  if (!author) {
    return NextResponse.json({ error: `Author not found: ${slug}` }, { status: 404 });
  }

  const updates: Partial<typeof authors.$inferInsert> = {};
  if (body.bio !== undefined) updates.bio = body.bio;
  if (body.roleTitle !== undefined) updates.roleTitle = body.roleTitle;
  if (body.expertiseTags !== undefined) updates.expertiseTags = body.expertiseTags;
  if (body.socialLinks !== undefined) updates.socialLinks = body.socialLinks;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  await db.update(authors).set(updates).where(eq(authors.id, author.id));

  await db.insert(auditLog).values({
    userId: null,
    userName: "publish-api",
    action: "author.update",
    entityType: "author",
    entityId: author.id,
    entityLabel: author.displayName,
  });

  invalidatePublicPaths(["/authors", `/authors/${slug}`]);
  revalidateTag("authors", "max");

  return NextResponse.json({
    slug,
    displayName: author.displayName,
    updated: Object.keys(updates),
  });
}
