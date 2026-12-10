import Link from "next/link";
import {
  ArrowRightIcon,
  ChatsCircleIcon,
  FilmSlateIcon,
  ImagesIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  MegaphoneIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { BanquetArt } from "@/components/illustrations/spot-art";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { benefits, featuredBenefit, type Benefit } from "@/lib/marketing";

const icons: Record<Benefit["icon"], Icon> = {
  images: ImagesIcon,
  film: FilmSlateIcon,
  megaphone: MegaphoneIcon,
  search: MagnifyingGlassIcon,
  map: MapPinIcon,
  chats: ChatsCircleIcon,
};

// Each tile's icon sticker gets its own colour and tilt.
const stickers = [
  "bg-sun text-night -rotate-6",
  "bg-sky text-white rotate-3",
  "bg-coral text-white -rotate-3",
  "bg-brand-navy text-white rotate-6",
  "bg-sun text-night rotate-3",
  "bg-sky text-white -rotate-6",
];

const CURVE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Benefits as a sticker board: banquet and hospitality is the largest tile,
 * the six core services sit around it, the last two run wide on desktop.
 */
export function ServicesBoard() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-20 sm:py-24">
      <div className="container-site">
        <Reveal className="max-w-[680px]">
          <p className="eyebrow-rule">What we do</p>
          <h2 id="services-heading" className="heading-4 mt-4 sm:heading-3">
            Pick one service or the whole set.
          </h2>
          <p className="body-3 mt-4 text-muted lg:body-7">
            Every service is planned around one goal: more enquiries from the right people.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StaggerItem className="sm:col-span-2 lg:row-span-2">
            <Link
              href={featuredBenefit.href}
              className={`art-lift group focus-ring flex h-full flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-brand-navy p-6 text-white transition-transform duration-500 ${CURVE} hover:-translate-y-1 active:scale-[0.98] sm:p-8 dark:bg-surface-raised`}
            >
              <div>
                <p className="caption-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sun">
                  Featured specialty
                </p>
                <h3 className="heading-5 mt-6 max-w-md sm:heading-4">{featuredBenefit.title}</h3>
                <p className="body-3 mt-4 max-w-md text-white/70">{featuredBenefit.body}</p>
              </div>
              {/* Drawing above the link on phones, beside it from sm */}
              <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
                <span className="button-sm inline-flex shrink-0 items-center gap-2 text-sun">
                  {featuredBenefit.linkLabel}
                  <ArrowRightIcon
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${CURVE} group-hover:translate-x-1`}
                  />
                </span>
                <BanquetArt className="h-40 w-40 shrink-0 sm:h-48 sm:w-48 lg:h-64 lg:w-64" />
              </div>
            </Link>
          </StaggerItem>

          {benefits.map((benefit, i) => {
            const BenefitIcon = icons[benefit.icon];
            const wide = i >= 4;
            return (
              <StaggerItem key={benefit.title} className={wide ? "lg:col-span-2" : ""}>
                <div
                  className={`flex h-full flex-col gap-6 rounded-3xl border border-line bg-surface p-6 ${
                    wide ? "lg:flex-row lg:items-center" : ""
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-4 border-white shadow-[var(--sticker-shadow)] ${stickers[i]}`}
                  >
                    <BenefitIcon size={22} weight="fill" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="heading-6">{benefit.title}</h3>
                    <p className="body-3 mt-2 text-muted">{benefit.body}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="mt-8">
          <Link href="/services/digital-marketing" className="btn-secondary button-sm">
            See all marketing services
            <ArrowRightIcon size={16} weight="bold" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
