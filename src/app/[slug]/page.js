import { notFound } from "next/navigation";
import PageSections from "@/components/PageSections/PageSections";
import { buildMetadata } from "@/lib/pageSeo";
import { getCustomPage, getCustomPageList } from "@/lib/pages";

// Custom pages created in Sanity Studio → Pages (served at /your-slug).
export const revalidate = 60;

export async function generateStaticParams() {
  const pages = await getCustomPageList();
  return (pages || []).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = await getCustomPage(slug);
  if (!page) return { title: "Page not found", robots: { index: false } };

  return buildMetadata(page, {
    title: page.title,
    description: "",
    path: `/${slug}`,
  });
}

export default async function CustomPage({ params }) {
  const { slug } = await params;
  const page = await getCustomPage(slug);
  if (!page) notFound();

  const startsWithBanner = page.sections?.[0]?._type === "heroBannerSection";

  return (
    <div className="pb-16">
      {!startsWithBanner && (
        <h1 className="accent-sec text-5xl max-md:text-3xl font-medium text-center mt-16">
          {page.title}
        </h1>
      )}
      <PageSections sections={page.sections} />
    </div>
  );
}
