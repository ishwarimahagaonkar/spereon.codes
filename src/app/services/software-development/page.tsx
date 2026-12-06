import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { divisions } from "@/lib/data";
import { DivisionHero } from "@/components/division-hero";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { Cta } from "@/components/sections/cta";

const division = divisions.find((d) => d.slug === "software-development")!;

export const metadata: Metadata = {
  title: "Software Development",
  description:
    "Practical software products by Spereon that simplify business operations — StaffTrack for workforce management and GlamPower for salons.",
};

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <DivisionHero
        division={division}
        heading={division.heading ?? division.title}
        description={division.description}
      >
        <Link href="#products" className="btn-primary text-base">
          View Our Products
          <ArrowDown size={18} />
        </Link>
        <Link href="/contact" className="btn-secondary tech-link text-base">
          Request a Demo
          <ArrowRight size={18} className="tech-arrow" />
        </Link>
      </DivisionHero>

      <ProductShowcase />

      <Cta
        title="See How Our Products"
        highlight="Fit Your Business."
        description="Book a demo of StaffTrack or GlamPower and see how they can simplify your daily operations."
        buttonLabel="Request a Demo"
      />
    </>
  );
}
