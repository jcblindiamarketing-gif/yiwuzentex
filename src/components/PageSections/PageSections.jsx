import HeroBanner from "./sections/HeroBanner";
import IntroText from "./sections/IntroText";
import ImageText from "./sections/ImageText";
import SplitIntro from "./sections/SplitIntro";
import ImageStatement from "./sections/ImageStatement";
import RichText from "./sections/RichText";
import Cta from "./sections/Cta";
import dynamic from "next/dynamic";
import {
  HomeBanner,
  HomeAbout,
  FeatureGrid,
  ServicesShowcase,
  WorldMap,
  RecentArticles,
} from "./sections/HomeSections";

const ContactSection = dynamic(() => import("./sections/ContactSection"));

const SECTION_COMPONENTS = {
  heroBannerSection: HeroBanner,
  introTextSection: IntroText,
  imageTextSection: ImageText,
  splitIntroSection: SplitIntro,
  imageStatementSection: ImageStatement,
  featureGridSection: FeatureGrid,
  richTextSection: RichText,
  ctaSection: Cta,
  contactSection: ContactSection,
  homeBannerSection: HomeBanner,
  homeAboutSection: HomeAbout,
  servicesShowcaseSection: ServicesShowcase,
  worldMapSection: WorldMap,
  recentArticlesSection: RecentArticles,
};

/** Renders the sections of a Sanity "Page" document in order. */
export default function PageSections({ sections }) {
  return (
    <>
      {(sections || []).map((section, i) => {
        const Component = SECTION_COMPONENTS[section?._type];
        if (!Component) return null;
        // Drop nulls so component default values apply.
        const props = Object.fromEntries(
          Object.entries(section).filter(([, v]) => v !== null && v !== undefined)
        );
        return <Component key={section._key || i} {...props} />;
      })}
    </>
  );
}
