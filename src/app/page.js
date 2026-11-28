import ProblemSolve from "@/components/Features/Features";
import BlogCard from "@/components/BlogCard/BlogCard";
import About from "@/containers/About/About";
import Header from "@/containers/Header/Header";
import InteractiveWorldMap from "@/containers/InteractiveWorldMap/InteractiveWorldMap";
import Services from "@/containers/Services/Services";
import { client } from "@/sanity/lib/client";
import { fetchBlogs } from "./blogs/query";
import Link from "next/link";

export const metadata = {
  title: {
    absolute: "Yiwu ZENTREX | Global Sourcing & Supply Chain Partner",
  },
  description:
    "Yiwu ZENTREX sources and supplies automobile tyres, batteries, auto parts, hardware & tools and kitchen & foodservice products for global buyers.",
  alternates: { canonical: "/" },
};

async function getBannersByTitle(title) {
  const query = `*[_type == "siteBanner" && page == $title][0]{
    banners[] {
      image {
        asset-> {
          url
        }
      },
      ctaUrl,
      alt
    }
  }`;

  try {
    const data = await client.fetch(
      query,
      { title },
      { next: { revalidate: 3600 * 24 } }
    );
    return data?.banners || [];
  } catch (error) {
    console.error(`Error fetching ${title} banners:`, error);
    return [];
  }
}

async function getProductSegments() {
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

async function getRecentArticles() {
  try {
    return await fetchBlogs(3);
  } catch (error) {
    console.error("Error fetching recent articles:", error);
    return [];
  }
}

export default async function Home() {
  const [banners, segments, articles] = await Promise.all([
    getBannersByTitle("home"),
    getProductSegments(),
    getRecentArticles(),
  ]);

  return (
    <div className="">
      <h1 className="sr-only">
        Yiwu ZENTREX – Global Sourcing and Supply Chain Partner
      </h1>
      <Header banners={banners} />
      <About />
      <ProblemSolve />
      <Services segments={segments} />
      <InteractiveWorldMap />

      {articles?.length > 0 && (
        <section className="app__container mt-20">
          <h2 className="accent-sec text-5xl max-md:text-3xl font-medium text-center">
            Our Recent Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {articles.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/blogs"
              className="inline-block bg-[#10797C] hover:bg-[#0d6163] text-white font-medium px-6 py-3 rounded-lg transition duration-300"
            >
              View All Articles
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
