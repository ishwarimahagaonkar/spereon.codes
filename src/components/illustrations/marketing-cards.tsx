import {
  BookmarkSimpleIcon,
  CalendarBlankIcon,
  ChatCircleIcon,
  HeartIcon,
  MapPinIcon,
  PaperPlaneTiltIcon,
  PlayIcon,
  TrendUpIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Sticker } from "@/components/illustrations/sticker";

// Small mock-ups of real marketing work, drawn as stickers. Purely
// illustrative: no numbers, ratings or real brands, so nothing reads as a
// claim. Fixed colours (brand-navy, night) keep them identical in both themes.

type CardProps = { className?: string; rotate?: number };

/** A short video post: the reels and content service. */
export function ReelCard({ className = "", rotate = 0 }: CardProps) {
  return (
    <Sticker rotate={rotate} className={className}>
      <div className="flex aspect-[9/14] flex-col justify-between rounded-2xl bg-brand-navy p-3 text-white">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 shrink-0 rounded-full bg-sun" />
          <span className="flex flex-1 flex-col gap-1">
            <span className="h-1 w-3/4 rounded-full bg-white/40" />
            <span className="h-1 w-1/2 rounded-full bg-white/25" />
          </span>
        </div>
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sun text-night">
          <PlayIcon size={20} weight="fill" />
        </span>
        <div className="flex items-center gap-3">
          <HeartIcon size={16} weight="fill" className="text-coral" />
          <ChatCircleIcon size={16} weight="bold" />
          <PaperPlaneTiltIcon size={16} weight="bold" />
          <BookmarkSimpleIcon size={16} weight="bold" className="ml-auto" />
        </div>
      </div>
    </Sticker>
  );
}

/** A paid social ad: the performance marketing service. */
export function AdCard({ className = "", rotate = 0 }: CardProps) {
  return (
    <Sticker rotate={rotate} className={className}>
      <div className="flex flex-col rounded-2xl bg-sun p-3 text-night">
        <span className="caption-4">Sponsored</span>
        <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded bg-coral">
          <span className="absolute top-2 right-3 h-6 w-6 rounded-full bg-white/90" />
          <svg
            viewBox="0 0 120 90"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-1/2 w-full"
            aria-hidden="true"
          >
            <path d="M0 60 40 30l28 22 22-16 30 24v30H0Z" fill="#112250" />
          </svg>
        </div>
        <span className="body-5 mt-2">Now taking bookings</span>
        <span className="caption-3 mt-2 self-start rounded-full bg-night px-3 py-1 text-white">
          Enquire now
        </span>
      </div>
    </Sticker>
  );
}

/** A local business listing: Google Business Profile and local SEO. */
export function ListingCard({ className = "", rotate = 0 }: CardProps) {
  return (
    <Sticker rotate={rotate} className={className}>
      <div className="flex flex-col rounded-2xl bg-white p-3 text-brand-navy">
        <div className="relative aspect-[16/9] overflow-hidden rounded bg-[#EEF2FB]">
          <svg
            viewBox="0 0 160 90"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path d="M0 62C40 50 70 72 160 40" stroke="#C9D6F5" strokeWidth="8" fill="none" />
            <path d="M58 0c6 30-4 60 10 90" stroke="#C9D6F5" strokeWidth="6" fill="none" />
            <path d="M112 0l-8 90" stroke="#DCE5F9" strokeWidth="4" fill="none" />
          </svg>
          <MapPinIcon
            size={28}
            weight="fill"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full text-coral"
          />
        </div>
        <span className="body-4 mt-2">Your business</span>
        <span className="caption-5 text-brand-navy/70">Open now</span>
        <div className="mt-2 flex gap-1">
          <span className="caption-4 rounded-full bg-sky px-2 py-0.5 text-white">Call</span>
          <span className="caption-4 rounded-full border border-brand-navy/15 px-2 py-0.5">
            Directions
          </span>
        </div>
      </div>
    </Sticker>
  );
}

/** A month with one date booked: enquiries turning into events. */
export function CalendarCard({ className = "", rotate = 0 }: CardProps) {
  return (
    <Sticker rotate={rotate} className={className}>
      <div className="rounded-2xl bg-white p-3 text-night">
        <div className="caption-3 flex items-center justify-between rounded bg-sun px-2 py-1">
          Bookings
          <CalendarBlankIcon size={14} weight="bold" />
        </div>
        <div className="mt-2 grid grid-cols-5 gap-1">
          {Array.from({ length: 15 }, (_, i) =>
            i === 8 ? (
              <span
                key={i}
                className="flex aspect-square items-center justify-center rounded-sm bg-coral text-white"
              >
                <HeartIcon size={10} weight="fill" />
              </span>
            ) : (
              <span key={i} className="aspect-square rounded-sm bg-[#F3EEE3]" />
            ),
          )}
        </div>
      </div>
    </Sticker>
  );
}

/** Rising bars: reporting and performance. */
export function ChartCard({ className = "", rotate = 0 }: CardProps) {
  const bars = [30, 42, 38, 56, 64, 82];
  return (
    <Sticker rotate={rotate} className={className}>
      <div className="rounded-2xl bg-sky p-3 text-white">
        <div className="caption-3 flex items-center justify-between">
          Enquiries
          <TrendUpIcon size={14} weight="bold" className="text-sun" />
        </div>
        <div className="mt-3 flex h-16 items-end gap-1">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-sm bg-white"
              style={{ height: `${h}%`, opacity: 0.45 + i * 0.11 }}
            />
          ))}
        </div>
      </div>
    </Sticker>
  );
}
