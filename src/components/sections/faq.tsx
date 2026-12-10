import Link from "next/link";
import { ArrowRightIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import { marketingFaqs, type Faq as FaqItem } from "@/lib/marketing";

type FaqProps = {
  items?: FaqItem[];
  title?: string;
};

/**
 * Questions and answers on native <details>, so they work without scripts
 * and stay readable to search engines. The answer fades and rises in.
 */
export function Faq({ items = marketingFaqs, title = "Questions, answered." }: FaqProps = {}) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 sm:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow-rule">FAQ</p>
          <h2 id="faq-heading" className="heading-4 mt-4 sm:heading-3">
            {title}
          </h2>
          <p className="body-3 mt-4 max-w-sm text-muted">
            Something else on your mind? Ask us directly.
          </p>
          <Link href="/contact" className="btn-secondary button-sm mt-6">
            Ask a question
            <ArrowRightIcon size={16} weight="bold" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal>
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <details
                key={item.q}
                className="faq-item rounded-2xl border border-line bg-surface transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] open:border-cobalt/40"
              >
                <summary className="focus-ring title-2 flex items-center justify-between gap-4 rounded-2xl px-6 py-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-cobalt">
                  {item.q}
                  <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-raised text-ink">
                    <PlusIcon size={16} weight="bold" aria-hidden="true" />
                  </span>
                </summary>
                <p className="faq-answer body-3 px-6 pb-6 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
