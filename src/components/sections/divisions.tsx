import { divisions } from "@/lib/data";
import { DivisionCard } from "@/components/division-card";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

/**
 * Homepage "What we do" — Spereon's four service divisions. Digital Marketing
 * leads as a wide featured card; the other three sit in a row beneath it.
 */
export function Divisions() {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-transparent via-accent/5 to-transparent py-20 sm:py-28"
    >
      <div className="container-site">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow-rule">What we do</p>
            <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Four ways we help businesses{" "}
              <span className="heading-gradient">grow.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:pb-2">
            From building your digital presence to developing powerful software,
            we bring technology, strategy, and creativity together.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-3 lg:gap-6">
          {divisions.map((division) => {
            const featured = division.slug === "digital-marketing";
            return (
              <StaggerItem
                key={division.slug}
                className={`h-full ${featured ? "lg:col-span-3" : ""}`}
              >
                <DivisionCard division={division} featured={featured} />
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
