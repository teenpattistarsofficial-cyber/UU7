import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { categories, pages, seoMeta } from "@/lib/db/schema";
import { eq, and, isNull } from "drizzle-orm";
import { verifyPublishToken } from "@/lib/publish/auth";

export const runtime = "nodejs";

// PATCH /api/ops/seo
// Body: { entityType: "category"|"page", slug: string, seoTitle?: string, metaDescription?: string, focusKeyword?: string }
// Upserts the seo_meta row for the given entity.
export async function PATCH(request: NextRequest) {
  if (!verifyPublishToken(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { entityType, slug, seoTitle, metaDescription, focusKeyword, canonicalUrl } = body as {
    entityType?: string;
    slug?: string;
    seoTitle?: string;
    metaDescription?: string;
    focusKeyword?: string;
    canonicalUrl?: string;
  };

  if (!entityType || !slug) {
    return NextResponse.json({ error: "Missing required fields: entityType, slug" }, { status: 400 });
  }
  if (entityType !== "category" && entityType !== "page") {
    return NextResponse.json({ error: "entityType must be 'category' or 'page'" }, { status: 400 });
  }

  let entityId: string | null = null;

  if (entityType === "category") {
    const cat = await db.query.categories.findFirst({
      where: and(eq(categories.slug, slug), isNull(categories.deletedAt)),
    });
    if (!cat) return NextResponse.json({ error: `No category found with slug: ${slug}` }, { status: 404 });
    entityId = cat.id;
  } else {
    const page = await db.query.pages.findFirst({
      where: and(eq(pages.slug, slug), isNull(pages.deletedAt)),
    });
    if (!page) return NextResponse.json({ error: `No page found with slug: ${slug}` }, { status: 404 });
    entityId = page.id;
  }

  const updates: Record<string, string | null> = {};
  if (seoTitle !== undefined) updates.seoTitle = seoTitle;
  if (metaDescription !== undefined) updates.metaDescription = metaDescription;
  if (focusKeyword !== undefined) updates.focusKeyword = focusKeyword;
  if (canonicalUrl !== undefined) updates.canonicalUrl = canonicalUrl;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  await db
    .insert(seoMeta)
    .values({ entityType, entityId, ...updates })
    .onConflictDoUpdate({
      target: [seoMeta.entityType, seoMeta.entityId],
      set: updates,
    });

  return NextResponse.json({ ok: true, entityType, slug, updated: updates });
}
