import images from "@/assets";
import Breadcrumb from "@/components/BreadCrumb/BreadCrumb";
import CmsImage from "../CmsImage";

// Same markup as the About / Contact / Supply Chain page headers.
export default function HeroBanner({ title, image, titleSize = "large", showBreadcrumb = true }) {
  const titleClass =
    titleSize === "medium"
      ? "text-5xl max-md:text-3xl font-semibold text-white"
      : "text-6xl max-md:text-3xl font-semibold text-white";

  return (
    <header className="relative w-full max-md:h-[300px]">
      <CmsImage
        image={image}
        fallback={images.AboutHeader}
        alt={title || "Banner"}
        className="w-full max-md:h-full object-cover"
        priority
      />
      <div className="absolute bottom-10 left-20 max-md:left-5 max-md:bottom-7">
        {title && <h1 className={titleClass}>{title}</h1>}
        {showBreadcrumb !== false && <Breadcrumb />}
      </div>
    </header>
  );
}
