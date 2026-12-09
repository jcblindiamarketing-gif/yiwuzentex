import {
  BASE_URL,
  createUrlSet,
  fetchSitemapEntries,
  xmlResponse,
} from "@/lib/sitemapXml";
import { getNoindexPageKeys } from "@/lib/robots";

export const dynamic = "force-dynamic";

// Built-in pages: path → Sanity "Pages" key (used to honour the No Index setting).
const STATIC_PAGES = [
  { path: "", key: "home" },
  { path: "/about-us", key: "about-us" },
  { path: "/services" },
  { path: "/services/supply-chain-management", key: "supply-chain-management" },
  { path: "/product-catalogues", key: "product-catalogues" },
  { path: "/product-segment", key: "product-segment" },
  { path: "/contact-us", key: "contact-us" },
  { path: "/blogs", key: "blogs" },
  { path: "/exhibition", key: "exhibition" },
];

export async function GET() {
  let pages = [];
  try {
    pages = await fetchSitemapEntries(
      `*[_type == "page" && !(_id in path("drafts.**"))]{
        pageType, pageKey, "slug": slug.current, noIndex, _updatedAt
      }`
    );
  } catch (error) {
    console.error("Error fetching pages for sitemap:", error);
  }

  const legacyNoIndex = await getNoindexPageKeys();
  const noIndexKeys = new Set([
    ...(pages || []).filter((p) => p.pageType === "system" && p.noIndex).map((p) => p.pageKey),
    ...(legacyNoIndex || []),
  ]);

  const builtIn = STATIC_PAGES.filter((p) => !p.key || !noIndexKeys.has(p.key)).map((p) => ({
    url: `${BASE_URL}${p.path}`,
  }));

  const custom = (pages || [])
    .filter((p) => p.pageType !== "system" && p.slug && !p.noIndex)
    .map((p) => ({ url: `${BASE_URL}/${p.slug}`, lastModified: p._updatedAt }));

  return xmlResponse(createUrlSet([...builtIn, ...custom]));
}
