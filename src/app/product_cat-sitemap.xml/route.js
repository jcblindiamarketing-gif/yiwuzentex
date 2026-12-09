import {
  BASE_URL,
  createUrlSet,
  xmlResponse,
  fetchSitemapEntries,
} from "@/lib/sitemapXml";

// Run on the server for every request, never prebuilt or cached by Next.js
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  // Only published, active categories that are not marked Noindex in Sanity
  const categories = await fetchSitemapEntries(`
    *[
      _type == "productCategory"
      && defined(slug.current)
      && isActive != false
      && !(_id in path("drafts.**"))
      && seoIndex != "noindex"
    ] {
      "slug": slug.current,
      "parentSlug": parent->slug.current,
      "grandParentSlug": parent->parent->slug.current,
      _updatedAt
    }
  `);

  return xmlResponse(
    createUrlSet(
      (categories || []).map((category) => {
        // Builds /product-segment/main/sub/sub-sub for up to 3 levels
        const path = [
          category.grandParentSlug,
          category.parentSlug,
          category.slug,
        ]
          .filter(Boolean)
          .join("/");

        return {
          url: `${BASE_URL}/product-segment/${path}`,
          lastModified: category._updatedAt,
        };
      })
    )
  );
}