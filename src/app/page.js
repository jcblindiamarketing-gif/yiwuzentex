import { getPageMetadata } from "@/lib/pageSeo";
import ProblemSolve from "@/components/Features/Features";
import BlogCard from "@/components/BlogCard/BlogCard";
import About from "@/containers/About/About";
import Header from "@/containers/Header/Header";
import InteractiveWorldMap from "@/containers/InteractiveWorldMap/InteractiveWorldMap";
import Services from "@/containers/Services/Services";
import PageSections from "@/components/PageSections/PageSections";
import { getSystemPage, hasSections } from "@/lib/pages";
import { getBannersByPage, getProductSegments, getRecentArticles } from "@/lib/homeData";
import Link from "next/link";

export async function generateMetadata() {
  return getPageMetadata("home", {
    title: "Yiwu ZENTREX | Global Sourcing & Supply Chain Partner",
    absoluteTitle: true,
    description:
      "Yiwu ZENTREX sources and supplies automobile tyres, batteries, auto parts, hardware & tools and kitchen & foodservice products for global buyers.",
    path: "/",
  });
}

const H1 = (
  <h1 className="sr-only">
    Yiwu ZENTREX – Global Sourcing and Supply Chain Partner
  </h1>
);

export default async function Home() {
  // Sections managed in Sanity (Pages → Home) replace the built-in layout.
  const page = await getSystemPage("home");
  if (hasSections(page)) {
    return (
      <div className="">
        {H1}
        <PageSections sections={page.sections} />
      </div>
    );
  }

  const [banners, segments, articles] = await Promise.all([
    getBannersByPage("home"),
    getProductSegments(),
    getRecentArticles(3),
  ]);

  return (
    <div className="">
      {H1}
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
