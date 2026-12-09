import PageSections from "@/components/PageSections/PageSections";
import { getSystemPage, hasSections } from "@/lib/pages";
import ContactPageDefault from "./ContactPageDefault";

export default async function ContactPage() {
  const page = await getSystemPage("contact-us");
  if (hasSections(page)) return <PageSections sections={page.sections} />;
  return <ContactPageDefault />;
}
