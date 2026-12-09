import { getPageMetadata } from "@/lib/pageSeo";
export async function generateMetadata() {
  return getPageMetadata("supply-chain-management", {
    title: "Supply Chain Management",
    description:
      "End-to-end supply chain management from Yiwu ZENTREX: sourcing, quality control, logistics and warehousing for global buyers.",
    path: "/services/supply-chain-management",
  });
}

export default function Layout({ children }) {
  return children;
}
