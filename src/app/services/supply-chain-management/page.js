import PageSections from "@/components/PageSections/PageSections";
import { getSystemPage, hasSections } from "@/lib/pages";
import SupplyChainDefault from "./SupplyChainDefault";

export default async function SupplyChainManagementPage() {
  const page = await getSystemPage("supply-chain-management");
  if (hasSections(page)) return <PageSections sections={page.sections} />;
  return <SupplyChainDefault />;
}
