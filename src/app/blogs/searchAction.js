"use server";

import { client } from "@/sanity/lib/client";

// Searches published, indexable blog posts by title for the blog sidebar search box.
export async function searchBlogs(term) {
  if (typeof term !== "string") return [];

  // Keep letters, numbers, spaces and hyphens only, and cap the length.
  const clean = term
    .slice(0, 60)
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .trim();

  const words = clean.split(/\s+/).filter((w) => w.length > 0).slice(0, 6);
  if (words.length === 0) return [];

  // "word*" lets "hand to" match "Hand Tools"
  const terms = words.map((w) => `${w}*`);

  try {
    return await client.fetch(
      `*[
        _type == "post"
        && defined(slug.current)
        && !(_id in path("drafts.**"))
        && seoIndex != "noindex"
        && (title match $terms || metaTitle match $terms)
      ] | order(_createdAt desc)[0...8] {
        _id,
        title,
        "slug": slug.current
      }`,
      { terms },
      { next: { revalidate: 300 } }
    );
  } catch (error) {
    console.error("Error searching blogs:", error);
    return [];
  }
}