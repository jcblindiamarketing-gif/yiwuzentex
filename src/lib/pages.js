import { client } from "@/sanity/lib/client";

const IMAGE = `{..., "alt": coalesce(alt, ""), asset->{url, metadata{dimensions{width, height}}}}`;

// Resolve image assets inside every section type.
const SECTIONS = `sections[]{
  ...,
  "image": image${IMAGE},
  slides[]{..., "image": image${IMAGE}},
  services[]{..., "image": image${IMAGE}},
  body[]{..., _type == "image" => {..., asset->{url, metadata{dimensions{width, height}}}}}
}`;

const PAGE_FIELDS = `_id, title, pageType, pageKey, "slug": slug.current, ${SECTIONS},
  metaTitle, metaDescription, canonicalUrl, noIndex, noFollow,
  "socialImage": socialImage.asset->url, _updatedAt`;

const fetchOptions = { next: { revalidate: 60 } };

/** Page document that controls a built-in website page (home, about-us, ...). */
export async function getSystemPage(pageKey) {
  try {
    return await client.fetch(
      `*[_type == "page" && pageType == "system" && pageKey == $pageKey][0]{${PAGE_FIELDS}}`,
      { pageKey },
      fetchOptions
    );
  } catch (error) {
    console.error(`Error fetching page "${pageKey}":`, error);
    return null;
  }
}

/** Custom page created in Sanity, by URL slug. */
export async function getCustomPage(slug) {
  try {
    return await client.fetch(
      `*[_type == "page" && pageType != "system" && slug.current == $slug][0]{${PAGE_FIELDS}}`,
      { slug },
      fetchOptions
    );
  } catch (error) {
    console.error(`Error fetching custom page "${slug}":`, error);
    return null;
  }
}

/** All custom pages (for the sitemap / static params). */
export async function getCustomPageList() {
  try {
    return await client.fetch(
      `*[_type == "page" && pageType != "system" && defined(slug.current)]{
        "slug": slug.current, noIndex, _updatedAt
      }`,
      {},
      fetchOptions
    );
  } catch (error) {
    console.error("Error fetching custom pages:", error);
    return [];
  }
}

/** True when the page document has sections that should replace the built-in content. */
export const hasSections = (page) => Array.isArray(page?.sections) && page.sections.length > 0;
