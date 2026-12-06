import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { divisions, featuredProducts } from "@/lib/data";
import { DivisionCard } from "@/components/division-card";
import { DivisionHero } from "@/components/division-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { Cta } from "@/components/sections/cta";

/**
 * Page body for a service division: intro, (optionally) the ready-to-use
 * products, links to the other divisions, and a contact CTA.
 */
export function DivisionPage({
  slug,
  showProducts = false,
}: {
  slug: string;
  showProducts?: boolean;
}) {
  const division = divisions.find((d) => d.slug === slug)!;
  const others = divisions.filter((d) => d.slug !== slug);

  return (
    <>
      <DivisionHero
        division={division}
        heading={division.heading ?? division.title}
        description={division.description}
      >
        <Link href="/contact" className="btn-primary tech-link text-base">
          Book Free Consultation
          <ArrowRight size={18} className="tech-arrow" />
        </Link>
      </DivisionHero>

      {showProducts && (
        <section className="dark bg-navy pb-8 text-white">
          <div className="container-site">
            <Reveal>
              <p className="eyebrow-rule">Ready-to-use products</p>
            </Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2">
              {featuredProducts.map((p) => (
                <StaggerItem key={p.slug} className="h-full">
                  <Link
                    href={`/products/${p.slug}`}
                    className="tech-card group flex h-full flex-col p-7 sm:p-8"
                  >
                    <span className="text-xs font-semibold tracking-wide text-accent">
                      {p.category}
                    </span>
                    <h2 className="font-display mt-3 text-2xl font-bold">
                      {p.name}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                      {p.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:text-accent">
                      Explore {p.name}
                      <ArrowRight size={16} className="tech-arrow" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <section className="dark bg-navy py-20 text-white sm:py-24">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow-rule">Explore more</p>
            <h2 className="font-display mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              Other ways we help businesses grow
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((d) => (
              <StaggerItem key={d.slug} className="h-full">
                <DivisionCard division={d} compact />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Cta
        title="Ready to get started with"
        highlight={`${division.title}?`}
        description="Tell us about your business and goals — we'll get back to you with how we can help."
        buttonLabel="Book Free Consultation"
      />
    </>
  );
}
