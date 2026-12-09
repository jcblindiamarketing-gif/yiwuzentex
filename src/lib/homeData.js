import { client } from "@/sanity/lib/client";
import { fetchBlogs } from "@/app/blogs/query";

export async function getBannersByPage(page) {
  const query = `*[_type == "siteBanner" && page == $page][0]{
    banners[] {
      image { asset-> { url } },
      ctaUrl,
      alt
    }
  }`;

  try {
    const data = await client.fetch(query, { page }, { next: { revalidate: 3600 * 24 } });
    return data?.banners || [];
  } catch (error) {
    console.error(`Error fetching ${page} banners:`, error);
    return [];
  }
}

export async function getProductSegments() {
  try {
    const segments = await client.fetch(
      `*[_type == "productCategory" && !defined(parent) && (isActive == true || !defined(isActive))] | order(title asc){
        _id,
        title,
        "slug": slug.current,
        "imageUrl": image.asset->url
      }`,
      {},
      { next: { revalidate: 3600 } }
    );
    return (segments || []).map((s) => ({ ...s, title: s.title?.trim() }));
  } catch (error) {
    console.error("Error fetching product segments:", error);
    return [];
  }
}

export async function getRecentArticles(count = 3) {
  try {
    return await fetchBlogs(count);
  } catch (error) {
    console.error("Error fetching recent articles:", error);
    return [];
  }
}
