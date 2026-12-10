import { QuotesIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { marketingProof } from "@/lib/marketing";

/**
 * Results and client reviews. Renders nothing until real data is added to
 * `marketingProof` in src/lib/marketing.ts (SKILL.md B8: never invent proof).
 */
export function Proof() {
  const { stats, reviews } = marketingProof;
  if (stats.length === 0 && reviews.length === 0) return null;

  return (
    <section aria-labelledby="proof-heading" className="py-20 sm:py-24">
      <div className="container-site">
        <Reveal className="max-w-[680px]">
          <p className="eyebrow-rule">Results</p>
          <h2 id="proof-heading" className="heading-4 mt-4 sm:heading-3">
            What our clients say.
          </h2>
        </Reveal>

        {stats.length > 0 && (
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="rounded-3xl border border-line bg-surface p-6">
                  <p className="heading-3 text-cobalt">{stat.value}</p>
                  <p className="body-6 mt-2 text-muted">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        )}

        {reviews.length > 0 && (
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <StaggerItem key={review.name}>
                <figure className="h-full rounded-3xl border border-line bg-surface p-6">
                  <QuotesIcon size={28} weight="fill" className="text-sun" aria-hidden="true" />
                  <blockquote className="body-7 mt-4">{review.quote}</blockquote>
                  <figcaption className="body-6 mt-6 text-muted">
                    <span className="body-4 text-ink">{review.name}</span>, {review.role}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}
