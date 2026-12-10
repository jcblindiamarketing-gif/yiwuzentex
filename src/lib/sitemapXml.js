export const BASE_URL = "https://www.yiwuzentrex.com";

export function escapeXml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function createUrlSet(entries) {
  const urls = entries
    .filter((entry) => entry.url)
    .map((entry) => {
      let lastmod = "";

      if (entry.lastModified) {
        const date = new Date(entry.lastModified);

        if (!Number.isNaN(date.getTime())) {
          lastmod = `<lastmod>${date.toISOString()}</lastmod>`;
        }
      }

      return `<url><loc>${escapeXml(entry.url)}</loc>${lastmod}</url>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

// No caching: sitemaps must reflect Index/Noindex changes right after Publish
export function xmlResponse(xml) {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

// Always read fresh data from Sanity (no Next.js data cache)
export async function fetchSitemapEntries(query, params) {
  const { client } = await import("@/sanity/lib/client");

  return client.fetch(query, params || {}, {
    cache: "no-store",
  });
}