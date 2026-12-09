import Link from "next/link";
import images from "@/assets";
import dynamic from "next/dynamic";
import BlogCard from "@/components/BlogCard/BlogCard";
import { getBannersByPage, getProductSegments, getRecentArticles } from "@/lib/homeData";

// Loaded only on pages that use the map (keeps other pages light).
const InteractiveWorldMap = dynamic(() => import("@/containers/InteractiveWorldMap/InteractiveWorldMap"));

const Header = dynamic(() => import("@/containers/Header/Header"));
const About = dynamic(() => import("@/containers/About/About"));
const ProblemSolve = dynamic(() => import("@/components/Features/Features"));
const Services = dynamic(() => import("@/containers/Services/Services"));
const clean = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== null && v !== undefined && v !== ""));

export async function HomeBanner({ slides }) {
  const custom = (slides || [])
    .filter((s) => s?.image?.asset?.url)
    .map((s) => ({ image: { asset: { url: s.image.asset.url } }, ctaUrl: s.ctaUrl, alt: s.alt }));
  const banners = custom.length ? custom : await getBannersByPage("home");
  return <Header banners={banners} />;
}

export function HomeAbout({ heading, image, text, buttonLabel, buttonLink }) {
  return <About image={image} {...clean({ heading, text, buttonLabel, buttonLink })} />;
}

export function FeatureGrid({ heading, items }) {
  return <ProblemSolve items={items} {...clean({ heading })} />;
}

const FALLBACK_SERVICE_IMAGES = [images.Supply, images.Shipping, images.Quality, images.Sourcing];

export async function ServicesShowcase({ heading, services, segmentsHeading, segmentsText }) {
  const segments = await getProductSegments();
  const cards = (services || [])
    .filter((s) => s?.title)
    .map((s, i) => ({
      id: s._key || i,
      title: s.title,
      image: s.image?.asset?.url || FALLBACK_SERVICE_IMAGES[i % FALLBACK_SERVICE_IMAGES.length],
    }));
  return (
    <Services
      segments={segments}
      services={cards.length ? cards : undefined}
      {...clean({ heading, segmentsHeading, segmentsText })}
    />
  );
}

export function WorldMap({ heading }) {
  return <InteractiveWorldMap {...clean({ heading })} />;
}

export async function RecentArticles({ heading = "Our Recent Articles", count = 3, buttonLabel = "View All Articles" }) {
  const articles = await getRecentArticles(count || 3);
  if (!articles?.length) return null;
  return (
    <section className="app__container mt-20">
      <h2 className="accent-sec text-5xl max-md:text-3xl font-medium text-center">
        {heading || "Our Recent Articles"}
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
          {buttonLabel || "View All Articles"}
        </Link>
      </div>
    </section>
  );
}
