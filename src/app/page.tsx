import { Hero } from "@/components/sections/hero";
import { FourForces } from "@/components/sections/four-forces";
import { ServicesBoard } from "@/components/sections/services-board";
import { TaglineReveal } from "@/components/tagline-reveal";
import { HowItWorks } from "@/components/sections/how-it-works";
import { AlsoFrom } from "@/components/sections/also-from";
import { Proof } from "@/components/sections/proof";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { homeTagline } from "@/lib/marketing";

// Digital marketing first (design doc 7.2). The earlier sections (Divisions,
// Stats, TrustedBy, WhyChoose, Process, TechStack, Testimonials) remain in
// src/components/sections; Divisions and Stats are still used on other pages.
export default function Home() {
  return (
    <>
      <Hero />
      <FourForces />
      <ServicesBoard />
      <TaglineReveal text={homeTagline} />
      <HowItWorks />
      <AlsoFrom />
      <Proof />
      <Faq />
      <Cta />
    </>
  );
}
