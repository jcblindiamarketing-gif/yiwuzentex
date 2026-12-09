import { client } from "@/sanity/lib/client";

export const SITE_URL = "https://www.yiwuzentrex.com";

// The "Pages" document wins; the legacy "Page SEO" document is the fallback.
const SEO_QUERY = `{
  "page": *[_type == "page" && pageType == "system" && pageKey == $pageKey][0]{
    metaTitle, metaDescription, canonicalUrl, noIndex, noFollow,
    "socialImage": socialImage.asset->url
  },
  "legacy": *[_type == "siteSeo" && pageKey == $pageKey][0]{
    metaTitle, metaDescription, canonicalUrl, seoIndex,
    "socialImage": socialImage.asset->url
  }
}`;

const pick = (...values) => values.find((v) => typeof v === "string" && v.trim())?.trim();

/**
 * Turn SEO values + code defaults into Next.js metadata.
 * defaults: { title, description, path, absoluteTitle }
 */
export function buildMetadata(seo, defaults) {
  const sanityTitle = pick(seo?.metaTitle);
  const title = sanityTitle || defaults.title;
  const description = pick(seo?.metaDescription) || defaults.description;
  const canonical = pick(seo?.canonicalUrl) || `${SITE_URL}${defaults.path}`;
  const image = seo?.socialImage || `${SITE_URL}/og-image.jpg`;

  const metadata = {
    // Titles entered in Sanity are used exactly as written.
    title: sanityTitle || defaults.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Yiwu ZENTREX",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };

  if (seo?.noIndex || seo?.noFollow) {
    const index = !seo.noIndex;
    const follow = !seo.noFollow;
    metadata.robots = { index, follow };
  }

  return metadata;
}

/**
 * Build Next.js metadata for a built-in page.
 * Values entered in Sanity Studio (Pages → SEO tab, or legacy Page SEO) override the code defaults.
 */
export async function getPageMetadata(pageKey, defaults) {
  let data = null;
  try {
    data = await client.fetch(SEO_QUERY, { pageKey }, { next: { revalidate: 60 } });
  } catch (error) {
    console.error(`Error fetching SEO for "${pageKey}":`, error);
  }

  const page = data?.page || {};
  const legacy = data?.legacy || {};
  const seo = {
    metaTitle: pick(page.metaTitle, legacy.metaTitle),
    metaDescription: pick(page.metaDescription, legacy.metaDescription),
    canonicalUrl: pick(page.canonicalUrl, legacy.canonicalUrl),
    socialImage: page.socialImage || legacy.socialImage,
    noIndex: page.noIndex || legacy.seoIndex === "noindex",
    noFollow: page.noFollow,
  };

  return buildMetadata(seo, defaults);
}
