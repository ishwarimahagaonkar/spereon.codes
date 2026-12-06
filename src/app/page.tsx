import { Hero } from "@/components/sections/hero";
// Sections kept for later — re-enable by uncommenting the import + JSX below.
// import { TrustedBy } from "@/components/sections/trusted-by";
// import { WhyChoose } from "@/components/sections/why-choose";
// import { Process } from "@/components/sections/process";
// import { TechStack } from "@/components/sections/tech-stack";
// import { Testimonials } from "@/components/sections/testimonials";
// import { Faq } from "@/components/sections/faq";
import { Divisions } from "@/components/sections/divisions";
import { Stats } from "@/components/sections/stats";
import { Cta } from "@/components/sections/cta";

// Featured products now live inside the Software Development division
// (/services/software-development), so they are not repeated here.
export default function Home() {
  return (
    <>
      <Hero />
      <Divisions />
      {/* <TrustedBy /> */}
      {/* <WhyChoose /> */}
      {/* <Process /> */}
      {/* <TechStack /> */}
      <Stats />
      {/* <Testimonials /> */}
      {/* <Faq /> */}
      <Cta />
    </>
  );
}
