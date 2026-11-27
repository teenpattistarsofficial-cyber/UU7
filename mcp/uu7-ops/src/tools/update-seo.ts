import { z } from "zod";
import { siteUrl, publishToken } from "../config.js";

async function callOps(path: string, init: RequestInit = {}) {
  const res = await fetch(new URL(path, siteUrl()), {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${publishToken()}`, "Content-Type": "application/json" },
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`${path} failed (${res.status}): ${JSON.stringify(body)}`);
  }
  return body;
}

export const updateSeoSchema = {
  entityType: z.enum(["category", "page"]).describe("'category' for a category index page, 'page' for a static CMS page (about-uu7, editorial-policy, etc.)."),
  slug: z.string().describe("The slug of the category or page, e.g. 'game-guides' or 'editorial-policy'."),
  seoTitle: z.string().optional().describe("30-60 chars. The layout appends ' | UU7' automatically, so do NOT include it here."),
  metaDescription: z.string().optional().describe("120-160 chars meta description."),
  focusKeyword: z.string().optional().describe("Primary focus keyword for the page."),
  canonicalUrl: z.string().optional().describe("Canonical URL override (usually left unset)."),
};

export async function updateSeo(args: {
  entityType: "category" | "page";
  slug: string;
  seoTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  canonicalUrl?: string;
}) {
  return callOps("/api/ops/seo", { method: "PATCH", body: JSON.stringify(args) });
}
