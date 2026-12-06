import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Division } from "@/lib/data";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";

/** Intro band shared by every division page: headline, actions, service list. */
export function DivisionHero({
  division,
  heading,
  description,
  children,
}: {
  division: Division;
  heading: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="dark relative overflow-hidden bg-navy text-white">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0" aria-hidden="true">
        <div className="blob left-[-12%] top-[-30%] h-96 w-96 bg-accent/30" />
        <div
          className="blob right-[-10%] top-[30%] h-80 w-80 bg-secondary/30"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <div className="container-site relative py-16 sm:py-24 lg:py-28">
        <Reveal>
          <Link
            href="/#services"
            className="tech-link mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-accent"
          >
            <ArrowLeft size={16} /> All services
          </Link>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow-rule">
              {division.number} — {division.title}
            </p>
            <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              {heading}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {description}
            </p>
            {children && (
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                {children}
              </div>
            )}
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-center gap-4">
                <span className="tech-icon h-12 w-12 !text-accent">
                  <Icon name={division.icon} size={22} />
                </span>
                <p className="font-display text-sm font-semibold tracking-wider text-slate-300 uppercase">
                  What we deliver
                </p>
              </div>
              <ul className="mt-6 divide-y divide-white/[0.07]">
                {division.services.map((service, i) => (
                  <li
                    key={service}
                    className="flex items-center gap-4 py-4 text-base text-slate-200"
                  >
                    <span className="font-display w-6 text-sm text-accent/80 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
