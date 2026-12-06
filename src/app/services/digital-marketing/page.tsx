import type { Metadata } from "next";
import {
  BanquetSection,
  CapabilitiesSection,
  PortfolioHero,
} from "@/components/marketing/portfolio-sections";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Digital Marketing — Banquet & Hospitality",
  description:
    "Banquet and hospitality marketing from Spereon: social media, venue reels, wedding and event campaigns, Google Business Profile, local SEO, paid ads and lead generation for venues.",
};

export default function DigitalMarketingPage() {
  return (
    <>
      <PortfolioHero />
      <BanquetSection />
      <CapabilitiesSection />
      <Cta
        title="Have a Business That Deserves"
        highlight="More Attention?"
        description="Let's build a digital presence that creates opportunities for your business."
        buttonLabel="Start a Project"
      />
    </>
  );
}
