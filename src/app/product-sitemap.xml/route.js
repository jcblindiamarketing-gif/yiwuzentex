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
  // Only published products that are not marked Noindex in Sanity
  const products = await fetchSitemapEntries(`
    *[
      _type == "product"
      && defined(slug.current)
      && !(_id in path("drafts.**"))
      && seoIndex != "noindex"
    ] {
      "slug": slug.current,
      _updatedAt
    }
  `);

  return xmlResponse(
    createUrlSet(
      (products || []).map((product) => ({
        url: `${BASE_URL}/products/${product.slug}`,
        lastModified: product._updatedAt,
      }))
    )
  );
}