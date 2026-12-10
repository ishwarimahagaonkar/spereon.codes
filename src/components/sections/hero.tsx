import Link from "next/link";
import { ArrowRightIcon, ConfettiIcon } from "@phosphor-icons/react/dist/ssr";
import { Highlighter, Sparkle } from "@/components/illustrations/doodles";
import { HeroDeck } from "@/components/sections/hero-deck";

// SKILL.md requires a text gradient on the hero heading only. design-allow
const HERO_TEXT = "text-hero-gradient"; // design-allow

export function Hero() {
  return (
    <section className="overflow-x-clip">
      <div className="container-site grid items-center gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:pt-20 lg:pb-24">
        {/* Text renders visible on the server: only the deck animates */}
        <div className="flex flex-col items-start">
          <p className="caption-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-cobalt">
            <Sparkle className="h-3 w-3 text-sun" />
            Digital marketing for growing businesses
          </p>

          <h1 className={`${HERO_TEXT} heading-3 mt-6 max-w-[680px] leading-tight sm:heading-2 xl:heading-1`}>
            <span className="block">Get found online.</span>
            <span className="block">
              Get{" "}
              <span className="relative isolate inline-block">
                <span aria-hidden="true" className="absolute -inset-x-2 top-2 -bottom-1 -z-10">
                  <Highlighter className="h-full w-full text-sun" />
                </span>
                <span className="hero-mark">chosen</span>
              </span>{" "}
              offline.
            </span>
          </h1>

          <p className="body-3 mt-6 max-w-[680px] text-muted lg:body-7">
            Spereon plans, creates and runs your digital marketing. Creative
            content, a clear strategy, the right tools and honest numbers,
            working together to bring you more enquiries.
          </p>

          <Link href="/contact" className="btn-primary button-md mt-8">
            Book a free consultation
            <ArrowRightIcon size={18} weight="bold" aria-hidden="true" />
          </Link>

          <p className="caption-1 mt-6 flex items-center gap-2 text-muted">
            <ConfettiIcon size={18} weight="duotone" className="shrink-0 text-coral" aria-hidden="true" />
            Specialist marketing for banquet halls, wedding venues and event spaces.
          </p>
        </div>

        <HeroDeck />
      </div>
    </section>
  );
}
