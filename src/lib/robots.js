// src/lib/robots.js
// Yoast-style Index / Noindex for the whole site.
// - Sanity documents (blogs, products, categories): use robotsFor(doc.seoIndex)
// - Fixed pages (homepage, About Us, Contact Us...): use await getPageRobots('about-us')
//   The key is the "Page Key" of that page's entry in "Site Page SEO" (home, about-us, contact-us ...)
// Only one tag is output (no googlebot tag):
//   Index:   <meta name="robots" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1">
//   Noindex: <meta name="robots" content="noindex, follow">
import { client } from '@/sanity/lib/client';

// Index pages also tell Google it may show a large image preview, a full text
// snippet and a full video preview (same as Yoast).
export const INDEX_ROBOTS = {
  index: true,
  follow: true,
  'max-image-preview': 'large',
  'max-snippet': -1,
  'max-video-preview': -1,
};

export function robotsFor(seoIndex) {
  if (seoIndex === 'noindex') {
    return { index: false, follow: true };
  }

  return INDEX_ROBOTS;
}

// Add to any GROQ filter so noindex documents are left out of sitemaps:
//   *[_type == "post" && defined(slug.current) && ${INDEXABLE}]
export const INDEXABLE = 'seoIndex != "noindex"';

const CACHE = { next: { revalidate: 3600 } };

// Robots for a fixed page, read from its "Site Page SEO" entry in Sanity.
// If no entry exists for that page, it stays Index.
export async function getPageRobots(pageKey) {
  try {
    const seoIndex = await client.fetch(
      `*[_type == "siteSeo" && pageKey == $pageKey && !(_id in path("drafts.**"))][0].seoIndex`,
      { pageKey },
      CACHE
    );
    return robotsFor(seoIndex);
  } catch (e) {
    // If Sanity cannot be reached, keep the page indexable
    return robotsFor('index');
  }
}

// Page Keys of fixed pages marked Noindex, so page-sitemap.xml can skip them.
export async function getNoindexPageKeys() {
  try {
    return await client.fetch(
      `*[_type == "siteSeo" && seoIndex == "noindex" && !(_id in path("drafts.**"))].pageKey`,
      {},
      CACHE
    );
  } catch (e) {
    return [];
  }
}