import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { DashedLoop, Sparkle, TornEdge } from "@/components/illustrations/doodles";
import { Reveal } from "@/components/reveal";

type CtaProps = {
  title?: string;
  highlight?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
};

/**
 * The closing band: navy, torn out of the page along its top edge, running
 * straight into the footer. Same button as the hero, plus the risk reversal.
 */
export function Cta({
  title = "Let's get your business",
  highlight = "found and chosen.",
  description = "Book a free consultation. No obligation, just an honest look at where your next customers will come from.",
  buttonLabel = "Book a free consultation",
  href = "/contact",
}: CtaProps = {}) {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-navy-block text-white">
      <TornEdge className="absolute inset-x-0 top-0 h-6 w-full sm:h-8" />
      <DashedLoop
        trigger="view"
        className="pointer-events-none absolute top-16 -left-32 h-96 w-96 text-white/20 sm:-left-16"
      />
      <DashedLoop
        trigger="view"
        delay={0.3}
        className="pointer-events-none absolute -right-40 -bottom-40 hidden h-96 w-96 rotate-180 text-white/20 md:block"
      />

      <div className="container-site relative pt-24 pb-20 text-center sm:pb-24">
        <Reveal>
          <Sparkle className="mx-auto h-6 w-6 text-sun" />
          <h2 id="cta-heading" className="heading-4 mx-auto mt-6 max-w-[680px] text-white sm:heading-3 lg:heading-2">
            {title} <span className="text-sun">{highlight}</span>
          </h2>
          <p className="body-3 mx-auto mt-6 max-w-xl text-white/70 lg:body-7">{description}</p>
          <Link href={href} className="btn-sun button-md mt-8">
            {buttonLabel}
            <ArrowRightIcon size={18} weight="bold" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
