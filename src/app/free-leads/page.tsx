import type { Metadata } from "next";
import { OpportunityScanner } from "./OpportunityScanner";

export const metadata: Metadata = {
  title: "Free Business Opportunity Scanner",
  description: "Search public business listings and scan their public websites for visible online presence and conversion gaps.",
};

export default function FreeLeadsPage() {
  return <OpportunityScanner />;
}
