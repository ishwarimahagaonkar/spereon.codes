import Link from "next/link";
import { ArrowRight, Check, MonitorPlay } from "lucide-react";
import { featuredProducts, products } from "@/lib/data";
import { ProductCarousel } from "@/components/product-carousel";
import { Reveal } from "@/components/reveal";

/**
 * "Built by Spereon" — the product showcase inside the Software Development
 * division. Each product pairs a device mockup (real app screenshots) with its
 * category, description, key features and a link to its product page.
 */
export function ProductShowcase() {
  return (
    <section
      id="products"
      className="dark relative overflow-hidden bg-navy py-24 text-white sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-rule justify-center">Built by Spereon</p>
          <h2 className="font-display mt-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Our Products.{" "}
            <span className="heading-gradient">Built for Businesses.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            Explore the digital products we&apos;ve developed to simplify
            business operations and solve real-world challenges.
          </p>
        </Reveal>

        <div className="mt-16 space-y-8 sm:mt-20 lg:space-y-10">
          {featuredProducts.map((item, i) => {
            const product = products.find((p) => p.slug === item.slug);
            const reversed = i % 2 === 1;

            return (
              <Reveal key={item.slug}>
                <article className="tech-card grid lg:grid-cols-2">
                  {/* Mockup panel */}
                  <div
                    className={`relative flex min-h-[26rem] items-center justify-center overflow-hidden border-white/[0.07] px-6 py-12 sm:min-h-[34rem] ${
                      reversed
                        ? "border-b lg:order-2 lg:border-b-0 lg:border-l"
                        : "border-b lg:border-r lg:border-b-0"
                    }`}
                  >
                    <div className="bg-grid absolute inset-0" aria-hidden="true" />
                    <div
                      className={`absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br opacity-50 blur-[90px] ${
                        product?.accent ?? "from-secondary to-accent"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="relative">
                      <ProductCarousel
                        name={item.name}
                        accent={product?.accent ?? "from-secondary to-accent"}
                        screenshots={product?.screenshots}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-sm text-slate-500 tabular-nums">
                        Product {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                      {item.name}
                    </h3>
                    <p className="mt-4 max-w-lg leading-relaxed text-slate-400">
                      {item.description}
                    </p>

                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-slate-200"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                      <Link
                        href={`/products/${item.slug}`}
                        aria-label={`View ${item.name}`}
                        className="btn-primary tech-link !px-6 !py-3 text-sm"
                      >
                        View Product
                        <ArrowRight size={16} className="tech-arrow" />
                      </Link>
                      <Link
                        href={`/contact?demo=${item.slug}`}
                        className="btn-secondary !px-6 !py-3 text-sm"
                      >
                        <MonitorPlay size={16} />
                        Request Demo
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
