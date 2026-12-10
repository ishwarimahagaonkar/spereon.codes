import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ResearchArt, SaasArt, SoftwareArt } from "@/components/illustrations/spot-art";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

// The other three divisions: same sticker language, smaller and quieter.
const divisions = [
  {
    href: "/services/software-development",
    title: "Software products",
    body: "Ready to use products like StaffTrack HRMS and GlamPower, built by our own team.",
    cta: "Explore software",
    Art: SoftwareArt,
  },
  {
    href: "/services/saas-subscriptions",
    title: "SaaS subscriptions",
    body: "Business tools on a monthly subscription, so you can start without building anything yourself.",
    cta: "Explore subscriptions",
    Art: SaasArt,
  },
  {
    href: "/services/market-research",
    title: "Market research",
    body: "Competitor, market and customer research to help you make better decisions.",
    cta: "Explore research",
    Art: ResearchArt,
  },
];

const CURVE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export function AlsoFrom() {
  return (
    <section aria-labelledby="also-heading" className="py-20 sm:py-24">
      <div className="container-site">
        <Reveal className="max-w-[680px]">
          <p className="eyebrow-rule">More from Spereon</p>
          <h2 id="also-heading" className="heading-4 mt-4 sm:heading-3">
            When your business needs more than marketing.
          </h2>
        </Reveal>

        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {divisions.map(({ href, title, body, cta, Art }) => (
            <StaggerItem key={href}>
              <Link
                href={href}
                className={`art-lift group focus-ring flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 ${CURVE} hover:border-cobalt active:scale-[0.98]`}
              >
                <Art className="h-20 w-20" />
                <h3 className="heading-6 mt-6">{title}</h3>
                <p className="body-3 mt-2 flex-1 text-muted">{body}</p>
                <span className="button-sm mt-6 inline-flex items-center gap-2 text-cobalt">
                  {cta}
                  <ArrowRightIcon
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${CURVE} group-hover:translate-x-1`}
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
