/**
 * Creates "Page" documents in Sanity pre-filled with the website's current
 * content (Home, About Us, Contact Us, Supply Chain Management), so editors
 * start from what is live today.
 *
 * Safe to run more than once: a page that already exists is NOT overwritten.
 *
 * Usage:
 *   1. Create a token with Editor rights: sanity.io/manage → API → Tokens
 *   2. Add it to .env.local:  SANITY_API_WRITE_TOKEN=xxxx
 *   3. node scripts/seed-pages.mjs
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "@sanity/client";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");

// Load .env.local without extra dependencies.
for (const file of [".env.local", ".env"]) {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) continue;
  for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset, SANITY_API_WRITE_TOKEN: token } =
  process.env;

if (!projectId || !dataset || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET or SANITY_API_WRITE_TOKEN in .env.local");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-04-08", useCdn: false });

const key = () => crypto.randomBytes(6).toString("hex");
const uploaded = {};

async function image(file, alt = "") {
  if (!uploaded[file]) {
    const asset = await client.assets.upload("image", fs.createReadStream(path.join(root, "src/assets", file)), {
      filename: file,
    });
    uploaded[file] = asset._id;
    console.log(`  uploaded ${file}`);
  }
  return { _type: "image", asset: { _type: "reference", _ref: uploaded[file] }, alt };
}

const section = (type, fields) => ({ _key: key(), _type: type, ...fields });

async function buildPages() {
  return [
    {
      _id: "page-home",
      title: "Home",
      pageKey: "home",
      sections: [
        section("homeBannerSection", { slides: [] }),
        section("homeAboutSection", {
          heading: "Founded with a vision to simplify international trade",
          image: await image("Home-Collage.jpg", "About Header"),
          text:
            "Yiwu ZENTREX is a trusted brand committed to serving the needs of global buyers. Founded with a vision to simplify international trade, Yiwu ZENTREX has evolved to meet the ever-changing demands of the global market. With a strong foundation built on expertise, trust, and innovation, we empower businesses by providing high-quality products that drive efficiency and growth.",
          buttonLabel: "Read More",
          buttonLink: "/services/supply-chain-management",
        }),
        section("featureGridSection", {
          heading: "The Problem We Solve",
          items: [
            { _key: key(), _type: "featureItem", icon: "handshake", title: "Unreliable Sourcing Partners", description: "Inconsistent suppliers can lead to delays, poor communication, and unreliable product delivery." },
            { _key: key(), _type: "featureItem", icon: "warning", title: "Lack of Quality Control", description: "Without proper inspection, products can fail to meet industry and regulatory standards." },
            { _key: key(), _type: "featureItem", icon: "shipping", title: "Disjointed Logistics Operations", description: "Managing shipping, inventory, and warehousing separately causes delays and increases costs." },
            { _key: key(), _type: "featureItem", icon: "cogs", title: "Limited Product Variety", description: "Businesses often struggle to find a single partner who can supply a wide range of product categories under one roof — causing time loss and inconsistent quality." },
          ],
        }),
        section("servicesShowcaseSection", {
          heading: "Growing success with all services.",
          services: [
            { _key: key(), _type: "serviceCard", title: "Supply Chain Management", image: await image("supply-chain.jpg") },
            { _key: key(), _type: "serviceCard", title: "Product Sourcing & Development", image: await image("shipment.webp") },
            { _key: key(), _type: "serviceCard", title: "Quality Control", image: await image("quality.jpg") },
            { _key: key(), _type: "serviceCard", title: "Shipment and Delivery", image: await image("sourcing.jpg") },
          ],
          segmentsHeading: "Our Product Segment",
          segmentsText:
            "ZENTREX delivers a versatile portfolio of high-quality products ranging from essential industrial solutions like automotive components, agricultural tools, and precision hardware, to globally trusted utility products tailored for modern business needs.",
        }),
        section("worldMapSection", { heading: "Where we are" }),
        section("recentArticlesSection", { heading: "Our Recent Articles", count: 3, buttonLabel: "View All Articles" }),
      ],
    },
    {
      _id: "page-about-us",
      title: "About Us",
      pageKey: "about-us",
      sections: [
        section("heroBannerSection", { title: "About US", image: await image("About-1.png", "About"), titleSize: "large", showBreadcrumb: true }),
        section("splitIntroSection", {
          heading: "Founded with a\nvision to simplify\ninternational trade",
          paragraphs: [
            "Yiwu ZENTREX is a trusted brand committed to serving the needs of global buyers. Founded with a vision to simplify international trade, Yiwu ZENTREX has evolved to meet the ever-changing demands of the global market. With a strong foundation built on expertise, trust, and innovation, we empower businesses by providing high-quality products that drive efficiency and growth.",
            "At ZENTREX , we engineer products that meet the highest industry standards. From cutting-edge technology to strict quality control, we ensure that every product is designed for maximum reliability and longevity. Our commitment to research and development allows us to continuously introduce innovative products that cater to evolving market needs.",
            "With a strong presence of ZENTREX brand products across different nations, we leverage our on-ground knowledge to offer even customized solutions that address specific business requirements. Whether it’s industry-specific product development or bulk supply, our expertise enables us to meet the unique demands of our clients efficiently.",
            "Our core industries include Automobile, Agriculture, and Hardware & Tools.",
          ],
        }),
        section("imageStatementSection", {
          image: await image("About.png", "About Header"),
          heading: "Our Vision",
          statement: "Creating Benchmark across the Globe in  Delivering Value with Versatility.",
        }),
      ],
    },
    {
      _id: "page-contact-us",
      title: "Contact Us",
      pageKey: "contact-us",
      sections: [
        section("heroBannerSection", { title: "Contact Us", image: await image("About-1.png", "Contact"), titleSize: "large", showBreadcrumb: false }),
        section("introTextSection", {
          heading: "Let’s Connect",
          text: "Whether you have a query, partnership idea, or business proposal — we’re here to help. Fill the form below and we’ll get back to you promptly.",
          layout: "narrow",
        }),
        section("contactSection", {
          address: "Room 3019, 3rd Floor, No.399 Jiangbin North Road, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province, 322000, China",
          email: "info@yiwuzentrex.com",
          phone: "+86 - 19557958903",
        }),
      ],
    },
    {
      _id: "page-supply-chain-management",
      title: "Supply Chain Management",
      pageKey: "supply-chain-management",
      sections: [
        section("heroBannerSection", { title: "Supply Chain Management", image: await image("About-1.png", "Supply Chain"), titleSize: "medium", showBreadcrumb: true }),
        section("introTextSection", {
          heading: "Seamless, Global & Reliable",
          text: "At ZENTREX, we ensure a seamless, efficient, and reliable supply chain that helps businesses stay ahead in a competitive market. Our comprehensive Supply Chain Management services cover every aspect, from product sourcing and development to quality control and shipment & delivery. With our global presence, industry expertise, and commitment to excellence, we provide customized products tailored to your business needs.",
          layout: "wide",
        }),
        section("imageTextSection", {
          heading: "Product Sourcing & Development",
          text: "ZENTREX connects you to a vast global supplier network backed by deep industry knowledge. We not only identify top-quality manufacturers but also co-develop tailored, innovative products that meet international standards. Whether you're launching a new line or expanding your portfolio, we ensure your products are market-ready and built to perform.",
          image: await image("sourcing.jpg", "Sourcing"),
          imagePosition: "left",
          grayBackground: false,
        }),
        section("imageTextSection", {
          heading: "Quality Control",
          text: "Quality isn't a checkbox — it's a commitment. At ZENTREX, we follow rigorous control procedures with multi-stage inspections, lab testing, and compliance assessments. Our dedicated Quality assurance teams ensure each product meets your expectations, industry regulations, and the highest standards — from factory floor to final dispatch.",
          image: await image("quality.jpg", "Quality Control"),
          imagePosition: "right",
          grayBackground: true,
        }),
        section("imageTextSection", {
          heading: "Shipment & Delivery",
          text: "Timely and secure delivery is the backbone of operational success. We collaborate with top logistics partners to provide inventory control, warehousing, and global shipping — using multi-modal transport strategies to reduce lead times and minimize disruption. From factory gate to your doorstep — we’ve got it covered.",
          image: await image("shipment.webp", "Shipment & Delivery"),
          imagePosition: "left",
          grayBackground: false,
        }),
      ],
    },
  ];
}

async function main() {
  // Copy existing SEO from the legacy "Page SEO" documents.
  const legacy = await client.fetch(`*[_type == "siteSeo"]{pageKey, metaTitle, metaDescription, canonicalUrl, socialImage}`);
  const legacyByKey = Object.fromEntries(legacy.map((d) => [d.pageKey, d]));

  const seoOnly = ["product-segment", "product-catalogues", "exhibition", "blogs"].map((k) => ({
    _id: `page-${k}`,
    title: { "product-segment": "Products Segment", "product-catalogues": "Product Catalogues", exhibition: "Exhibition", blogs: "Blogs" }[k],
    pageKey: k,
  }));

  const pages = [...(await buildPages()), ...seoOnly];

  for (const p of pages) {
    const { _id, ...rest } = p;
    const seo = legacyByKey[p.pageKey] || {};
    const doc = {
      _id,
      _type: "page",
      pageType: "system",
      noIndex: false,
      noFollow: false,
      ...(seo.metaTitle && { metaTitle: seo.metaTitle }),
      ...(seo.metaDescription && { metaDescription: seo.metaDescription }),
      ...(seo.canonicalUrl && { canonicalUrl: seo.canonicalUrl }),
      ...(seo.socialImage && { socialImage: seo.socialImage }),
      ...rest,
    };
    const res = await client.createIfNotExists(doc);
    console.log(res._createdAt === res._updatedAt ? `✔ ${p.title}` : `• ${p.title} already exists – skipped`);
  }
  console.log("Done. Open /studio → Pages.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
