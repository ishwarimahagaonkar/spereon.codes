import { DashedPath } from "@/components/illustrations/doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { steps } from "@/lib/marketing";

const markers = ["bg-sun text-night", "bg-sky text-white", "bg-coral text-white"];

/** Three steps strung along the dashed path, which draws in on entry. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="py-20 sm:py-24">
      <div className="container-site">
        <Reveal className="max-w-[680px]">
          <p className="eyebrow-rule">How it works</p>
          <h2 id="how-heading" className="heading-4 mt-4 sm:heading-3">
            From first call to first campaign.
          </h2>
        </Reveal>

        <div className="relative mt-12 lg:mt-16">
          {/* Horizontal path on desktop, vertical on smaller screens */}
          <DashedPath
            d="M0 24 C 150 0, 250 48, 400 24 S 650 0, 800 24 S 1050 48, 1200 24"
            viewBox="0 0 1200 48"
            trigger="view"
            stretch
            className="absolute inset-x-0 top-0 hidden h-12 w-full text-cobalt/60 lg:block"
          />
          <DashedPath
            d="M8 0 V 600"
            viewBox="0 0 16 600"
            trigger="view"
            vertical
            stretch
            className="absolute top-6 bottom-6 left-4 w-4 text-cobalt/60 lg:hidden"
          />

          <Stagger className="relative grid gap-12 lg:grid-cols-3">
            {steps.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="flex gap-6 lg:flex-col">
                  <span
                    className={`heading-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white shadow-[var(--sticker-shadow)] ${markers[i]}`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="heading-6">{step.title}</h3>
                    <p className="body-3 mt-2 max-w-sm text-muted">{step.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
