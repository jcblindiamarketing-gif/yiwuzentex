// src/lib/siteSchema.js
// Site-wide structured data (JSON-LD): Organization + LocalBusiness + WebSite.
// Used once in src/app/layout.js, so it appears on every page.

const SITE = "https://www.yiwuzentrex.com";
const ORG_ID = `${SITE}/#organization`;
const BUSINESS_ID = `${SITE}/#localbusiness`;
const WEBSITE_ID = `${SITE}/#website`;

const PHONE = "+86-19557958903";
const EMAIL = "info@yiwuzentrex.com";

const DESCRIPTION =
  "Yiwu ZENTREX is a China-based product supplier and exporter, offering automobile tyres, kitchen and foodservice products, batteries, auto parts, and hardware and tools to global importers, distributors, wholesalers, and business buyers across international markets.";

const LOGO = {
  "@type": "ImageObject",
  "@id": `${SITE}/#logo`,
  url: `${SITE}/web-app-manifest-512x512.png`,
  contentUrl: `${SITE}/web-app-manifest-512x512.png`,
  width: 512,
  height: 512,
  caption: "Yiwu ZENTREX",
};

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress:
    "Room 3019, 3rd Floor, No.399 Jiangbin North Road, Choucheng Street",
  addressLocality: "Yiwu",
  addressRegion: "Zhejiang",
  postalCode: "322000",
  addressCountry: "CN",
};

const COUNTRIES = [
  "United States", "Canada", "Mexico", "Brazil", "Argentina", "Peru", "Colombia",
  "Chile", "Ecuador", "Bolivia", "Germany", "France", "Italy", "Spain",
  "United Kingdom", "Poland", "Netherlands", "Belgium", "Romania", "Bulgaria",
  "Portugal", "Turkey", "Egypt", "Algeria", "Morocco", "Tunisia", "Angola",
  "South Africa", "Mauritius", "Seychelles", "Saudi Arabia",
  "United Arab Emirates", "Jordan", "Lebanon", "India", "Japan", "South Korea",
  "Sri Lanka", "Cambodia", "Vietnam", "Thailand", "Malaysia", "Indonesia",
  "Philippines", "Singapore", "Australia", "New Zealand",
];

// [name, path] for every product segment, sub-category and service
const OFFERS = [
  ["Automobile Tyres", "/product-segment/automobile-tyres"],
  ["Kitchen and Foodservice Products", "/product-segment/kitchen-and-foodservice"],
  ["Batteries", "/product-segment/batteries"],
  ["Auto Parts", "/product-segment/auto"],
  ["Hardware and Tools", "/product-segment/hardware-tools"],
  ["Mining Tyres", "/product-segment/automobile-tyres/mining-tyre"],
  ["OTR Tyres", "/product-segment/automobile-tyres/otr-tyre"],
  ["Industrial Tyres", "/product-segment/automobile-tyres/industrial-tyre"],
  ["PCR and TBR Tyres", "/product-segment/automobile-tyres/pcr-and-tbr-tyres"],
  ["Forklift Tyres", "/product-segment/automobile-tyres/forklift-tyre"],
  ["Motorcycle Tyres", "/product-segment/automobile-tyres/motorcycle-tyres"],
  ["Agricultural Tyres", "/product-segment/automobile-tyres/agricultural-tyre"],
  ["3 Tier Trolleys", "/product-segment/kitchen-and-foodservice/3-tier-trolley"],
  ["Pet Bowls", "/product-segment/kitchen-and-foodservice/pet-bowels"],
  ["Pet Cages", "/product-segment/kitchen-and-foodservice/pet-cage"],
  ["Chafers", "/product-segment/kitchen-and-foodservice/chafers"],
  ["Stock Pots", "/product-segment/kitchen-and-foodservice/stock-pot"],
  ["GN Pans", "/product-segment/kitchen-and-foodservice/gn-pans"],
  ["Cookware Sets", "/product-segment/kitchen-and-foodservice/cookware-sets"],
  ["Kitchen Sinks", "/product-segment/kitchen-and-foodservice/sink"],
  ["Lithium Ion Batteries", "/product-segment/batteries/lithium-ion-batteries"],
  ["Automotive Starting Batteries", "/product-segment/batteries/auto-starting-series"],
  ["Motorcycle Starting Batteries", "/product-segment/batteries/motorcycle-starting-series"],
  ["Backup Application Batteries", "/product-segment/batteries/backup-applications-batteries"],
  ["Machinery Parts", "/product-segment/auto/machinery-parts"],
  ["Car Spare Parts", "/product-segment/auto/car-spare-parts"],
  ["Motorcycle Parts and Accessories", "/product-segment/auto/motorcycle-parts-accessories"],
  ["Garden Decor", "/product-segment/hardware-tools/garden-decor"],
  ["Automotive Garage Tools", "/product-segment/hardware-tools/automotive-garage-tools"],
  ["Safety Equipment", "/product-segment/hardware-tools/safety-equipments"],
  ["Lubrication Tools", "/product-segment/hardware-tools/lubrication-tools"],
  ["Vices and Clamps", "/product-segment/hardware-tools/vices-clamps"],
  ["Pliers and Pincers", "/product-segment/hardware-tools/pliers-pincers"],
  ["Striking Tools", "/product-segment/hardware-tools/striking-tools"],
  ["Garden Tools", "/product-segment/hardware-tools/garden-tools"],
  ["Wrenches and Socket Sets", "/product-segment/hardware-tools/wrenches-socket-sets"],
  ["Hardware Items", "/product-segment/hardware-tools/hardware-items"],
];

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Yiwu ZENTREX",
      alternateName: "Zentrex",
      url: `${SITE}/`,
      logo: LOGO,
      image: { "@id": `${SITE}/#logo` },
      description: DESCRIPTION,
      email: EMAIL,
      telephone: PHONE,
      address: ADDRESS,
      areaServed: [
        ...COUNTRIES.map((name) => ({ "@type": "Country", name })),
        { "@type": "Place", name: "Worldwide" },
      ],
      makesOffer: [
        ...OFFERS.map(([name, path]) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Thing", name, url: `${SITE}${path}` },
        })),
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Supply Chain Management",
            url: `${SITE}/services/supply-chain-management`,
          },
        },
      ],
      knowsAbout: [
        "Automobile tyres",
        "Kitchen and foodservice equipment",
        "Automotive and industrial batteries",
        "Automotive spare parts and machinery parts",
        "Hardware tools and equipment",
        "Global sourcing and trading",
        "Supply chain management services",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: PHONE,
        email: EMAIL,
        areaServed: "Worldwide",
        availableLanguage: [
          "English", "Chinese", "Spanish", "French",
          "Arabic", "German", "Portuguese", "Russian",
        ],
      },
      sameAs: [
        "https://www.pinterest.com/YiwuZentrex/",
        "https://wtoregister.com/en/profile/145797/yiwu-zentrex",
        "https://www.brownbook.net/business/56179651/yiwu-zentrex",
        "https://businesslistingplus.com/profile/yiwu-zentrex/",
        "https://www.prospectwiki.com/company/yiwu-zentrex-385864",
        "https://exportersway.com/item/17999/automotive-parts-supplier-exporter-from-china-yiwu-zentrex",
        "https://ensun.io/product/auto-parts-6b166da7570ffb0371d2ed7e-managed",
        "https://www.tradeaventus.com/supplier/yiwu-zentrex",
        "https://zumvu.com/yiwuzentrex/",
        "https://gravatar.com/yiwuzentrex",
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      name: "Yiwu ZENTREX",
      url: `${SITE}/`,
      logo: { "@id": `${SITE}/#logo` },
      image: `${SITE}/web-app-manifest-512x512.png`,
      description: DESCRIPTION,
      telephone: PHONE,
      email: EMAIL,
      priceRange: "$$",
      address: ADDRESS,
      geo: {
        "@type": "GeoCoordinates",
        latitude: 29.341496611092712,
        longitude: 120.10890055952974,
      },
      hasMap: "https://maps.app.goo.gl/zLfsBfeBM5bF64LA7",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
        ],
        opens: "09:30",
        closes: "18:00",
      },
      parentOrganization: { "@id": ORG_ID },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE,
      name: "Yiwu ZENTREX",
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

// Safe string for <script type="application/ld+json">
export const siteSchemaJson = JSON.stringify(siteSchema).replace(/</g, "\\u003c");