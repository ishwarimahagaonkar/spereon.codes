import Link from "next/link";
import { ArrowRight, ConciergeBell } from "lucide-react";
import type { Division } from "@/lib/data";
import { Icon } from "@/components/icon";
import { MarketingVisual } from "@/components/marketing-visual";

function ServiceList({
  services,
  className = "",
}: {
  services: string[];
  className?: string;
}) {
  return (
    <ul className={`grid gap-x-6 gap-y-3 ${className}`}>
      {services.map((service) => (
        <li
          key={service}
          className="flex items-center gap-3 text-sm text-foreground/80"
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-accent/70"
            aria-hidden="true"
          />
          {service}
        </li>
      ))}
    </ul>
  );
}

function CardCta({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`mt-auto inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors duration-300 group-hover:text-accent dark:text-accent ${className}`}
    >
      {label}
      <ArrowRight size={16} className="tech-arrow" aria-hidden="true" />
    </span>
  );
}

/**
 * Card for one of Spereon's four service divisions; the whole card links to
 * the division page.
 * - default: icon, number, title, description, services, CTA
 * - `compact`: drops the service list (for "other divisions" rows)
 * - `featured`: wide text + visual layout (used for Digital Marketing)
 */
export function DivisionCard({
  division,
  compact = false,
  featured = false,
}: {
  division: Division;
  compact?: boolean;
  featured?: boolean;
}) {
  const href = `/services/${division.slug}`;

  if (featured) {
    const regular = division.services.filter((s) => s !== division.specialty);
    return (
      <Link
        href={href}
        className="tech-card group grid h-full gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-10"
      >
        <div className="flex flex-col">
          <p className="eyebrow-rule">
            {division.number} — {division.title}
          </p>
          <h3 className="font-display mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {division.heading ?? division.title}
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            {division.description}
          </p>

          <ServiceList
            services={regular}
            className="mt-7 border-t border-line pt-6 sm:grid-cols-2"
          />

          {division.specialty && (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-accent/25 bg-accent/[0.06] px-4 py-3 transition-colors duration-300 group-hover:border-accent/45">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <ConciergeBell size={16} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-foreground">
                {division.specialty}
              </span>
              <span className="ml-auto hidden rounded-full border border-accent/30 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-secondary uppercase sm:inline dark:text-accent">
                Specialised
              </span>
            </div>
          )}

          <CardCta label={division.cta} className="pt-8" />
        </div>

        <MarketingVisual />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`tech-card group flex h-full flex-col ${
        compact ? "p-6 sm:p-7" : "p-7 sm:p-9"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className={`tech-icon shrink-0 ${compact ? "h-12 w-12" : "h-14 w-14"}`}>
          <Icon name={division.icon} size={compact ? 22 : 26} />
        </span>
        <span
          className={`font-display leading-none font-bold text-foreground/10 transition-colors duration-300 group-hover:text-accent/30 ${
            compact ? "text-3xl" : "text-5xl"
          }`}
          aria-hidden="true"
        >
          {division.number}
        </span>
      </div>

      <h3
        className={`font-display font-semibold tracking-tight ${
          compact ? "mt-6 text-xl" : "mt-8 text-2xl"
        }`}
      >
        {division.title}
      </h3>
      <p
        className={`mt-3 leading-relaxed text-muted ${
          compact ? "line-clamp-3 text-sm" : "text-[0.95rem]"
        }`}
      >
        {division.description}
      </p>

      {!compact && (
        <ServiceList
          services={division.services}
          className="mt-7 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-1"
        />
      )}

      <CardCta label={division.cta} className={compact ? "pt-6" : "pt-9"} />
    </Link>
  );
}
