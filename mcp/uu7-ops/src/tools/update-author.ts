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

export const updateAuthorSchema = {
  slug: z.string().describe("The author's slug, e.g. \"arjun-mehta\"."),
  bio: z.string().optional().describe("Author bio for E-E-A-T. Write 80–180 words covering experience, areas of expertise, and what the author covers on this site."),
  roleTitle: z.string().optional().describe("Author's role/title shown on their profile page, e.g. \"Senior Game Strategy Analyst\"."),
  expertiseTags: z.array(z.string()).optional().describe("Expertise tags shown as badges on the author page, e.g. [\"Teen Patti\", \"Rummy\", \"Poker Strategy\"]."),
  socialLinks: z.record(z.string()).optional().describe("Social links object, e.g. {\"twitter\": \"https://x.com/handle\", \"linkedin\": \"https://linkedin.com/in/...\"}"),
};

export async function updateAuthor(args: {
  slug: string;
  bio?: string;
  roleTitle?: string;
  expertiseTags?: string[];
  socialLinks?: Record<string, string>;
}) {
  const { slug, ...body } = args;
  return callOps(`/api/ops/author/${slug}`, { method: "PATCH", body: JSON.stringify(body) });
}
