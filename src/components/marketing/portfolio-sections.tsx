import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { banquetAudience, banquetServices, capabilities } from "@/lib/marketing";
import { Icon } from "@/components/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

/* ------------------------------------------------------------------ Hero */

export function PortfolioHero() {
  return (
    <section>
      <div className="container-site py-14 sm:py-20 lg:py-28">
        <Reveal>
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft size={16} /> Back to home
            </Link>
          </div>
          <p className="eyebrow-rule">Digital Marketing / Our Work</p>
          <h1 className="font-display mt-6 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl lg:leading-[1.02]">
            Ideas That Turn Into{" "}
            <span className="heading-gradient">Impact.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            Explore how we help businesses build their digital presence through
            creative campaigns, strategic content and performance-driven
            marketing.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="#banquet" className="btn-primary text-base">
              Explore Our Work
              <ArrowDown size={18} />
            </Link>
            <Link href="/contact" className="btn-secondary tech-link text-base">
              Start a Project
              <ArrowRight size={18} className="tech-arrow" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Banquet */

export function BanquetSection() {
  const count = String(banquetServices.length).padStart(2, "0");

  return (
    <section id="banquet" className="border-y border-line bg-card py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow-rule">Banquet &amp; Hospitality Marketing</p>
          <h2 className="font-display mt-6 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            Make Your Venue the First Choice for{" "}
            <span className="heading-gradient">Every Celebration.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              We help banquet halls, wedding venues and event spaces build a
              strong digital presence, attract potential customers and generate
              booking enquiries through strategic digital marketing.
            </p>

            <div className="mt-8 border-t border-line pt-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                Built for
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {banquetAudience.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/contact" className="btn-primary tech-link mt-10 text-base">
              Grow Your Venue With Us
              <ArrowRight size={18} className="tech-arrow" />
            </Link>
          </Reveal>

          <div>
            <div className="mb-4 flex items-baseline justify-between text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              <span>What we do for venues</span>
              <span className="tabular-nums">{count} services</span>
            </div>
            <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {banquetServices.map((service, i) => (
                <StaggerItem
                  key={service}
                  className={
                    i === banquetServices.length - 1 && banquetServices.length % 2 === 1
                      ? "sm:col-span-2"
                      : ""
                  }
                >
                  <div className="group relative h-full bg-card p-6 transition-colors duration-300 hover:bg-background sm:p-8">
                    <span className="font-display text-sm text-muted tabular-nums transition-colors duration-300 group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-6 text-lg font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:mt-10 sm:text-xl">
                      {service}
                    </h3>
                    <span
                      className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-[width] duration-500 ease-out group-hover:w-full"
                      aria-hidden="true"
                    />
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Capabilities */

export function CapabilitiesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow-rule">Our capabilities</p>
          <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            What We Bring to Every Project.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            Every campaign combines the same four disciplines — so ideas are
            grounded in strategy and results keep improving.
          </p>
        </Reveal>

        <Stagger className="border-b border-line">
          {capabilities.map((c, i) => (
            <StaggerItem key={c.title}>
              <div className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 border-t border-line py-8 sm:grid-cols-[3rem_1fr_auto] sm:gap-x-8 sm:py-10">
                <span className="font-display pt-1 text-sm text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                    {c.title}
                  </h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted">{c.desc}</p>
                </div>
                <span className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white sm:flex">
                  <Icon name={c.icon} size={22} />
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
