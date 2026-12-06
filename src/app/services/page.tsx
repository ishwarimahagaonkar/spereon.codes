import type { Metadata } from "next";
import { Divisions } from "@/components/sections/divisions";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Digital marketing, software development, SaaS subscriptions and market research — four ways Spereon helps businesses grow.",
};

export default function ServicesPage() {
  return (
    <>
      <Divisions />
      <Cta />
    </>
  );
}
