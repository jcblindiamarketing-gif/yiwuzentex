import { getPageMetadata } from "@/lib/pageSeo";
export async function generateMetadata() {
  return getPageMetadata("contact-us", {
    title: "Contact Us",
    description:
      "Contact Yiwu ZENTREX for product sourcing, quotations and supply chain enquiries. Email info@yiwuzentrex.com or call +86 19557958903.",
    path: "/contact-us",
  });
}

export default function Layout({ children }) {
  return children;
}
