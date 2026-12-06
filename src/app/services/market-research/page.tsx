import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";

export const metadata: Metadata = {
  title: "Market Research",
  description:
    "Competitor analysis, market analysis, customer research and business intelligence from Spereon.",
};

export default function MarketResearchPage() {
  return <DivisionPage slug="market-research" />;
}
