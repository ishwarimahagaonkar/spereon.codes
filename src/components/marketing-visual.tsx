import {
  Bookmark,
  Heart,
  Megaphone,
  MessageCircle,
  Send,
  TrendingUp,
} from "lucide-react";

// Relative bar heights for the illustrative growth chart (no real data).
const bars = [34, 46, 40, 58, 52, 72, 88];
const channels = ["Social", "Search", "Ads", "Hospitality"];
const meters = [
  { label: "Reach", width: "78%" },
  { label: "Engagement", width: "64%" },
  { label: "Leads", width: "52%" },
];

/**
 * Illustrative campaign dashboard with a floating social post, drawn with the
 * site's own tokens. Purely decorative; reacts to hover on the parent `.group`.
 */
export function MarketingVisual() {
  return (
    <div
      className="dm-visual relative h-full min-h-[22rem] overflow-hidden rounded-2xl border border-line bg-background sm:min-h-[21rem]"
      aria-hidden="true"
    >
      {/* dot texture */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(79,127,255,0.16)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />

      {/* Campaign dashboard */}
      <div className="absolute top-4 right-4 left-4 rounded-xl border border-line bg-card p-4 shadow-[0_12px_32px_-18px_rgba(17,34,80,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:top-6 sm:right-6 sm:left-[22%]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-line" />
              <span className="h-1.5 w-1.5 rounded-full bg-line" />
              <span className="h-1.5 w-1.5 rounded-full bg-line" />
            </span>
            <span className="text-[11px] font-semibold text-foreground">
              Campaign overview
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Live
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {channels.map((c, i) => (
            <span
              key={c}
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                i === 0
                  ? "bg-accent text-white"
                  : c === "Hospitality"
                    ? "border border-accent/40 text-accent"
                    : "border border-line text-muted"
              }`}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-4 flex h-20 items-end gap-1.5 border-b border-line pb-px sm:h-24">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 origin-bottom scale-y-[0.82] rounded-t-[4px] bg-gradient-to-t from-secondary to-accent transition-transform duration-500 ease-out group-hover:scale-y-100"
              style={{
                height: `${h}%`,
                opacity: 0.45 + i * 0.08,
                transitionDelay: `${i * 40}ms`,
              }}
            />
          ))}
        </div>

        <div className="mt-3 hidden space-y-2 sm:block">
          {meters.map((m) => (
            <div key={m.label} className="flex items-center gap-3">
              <span className="w-16 text-[10px] text-muted">{m.label}</span>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                <span
                  className="block h-full origin-left scale-x-90 rounded-full bg-accent transition-transform duration-700 ease-out group-hover:scale-x-100"
                  style={{ width: m.width }}
                />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement notification */}
      <div className="absolute top-[58%] right-3 sm:top-[46%] inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-[10px] font-semibold text-foreground shadow-[0_8px_20px_-12px_rgba(17,34,80,0.4)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 sm:right-4">
        <TrendingUp size={12} className="text-success" />
        Engagement rising
      </div>

      {/* Floating social post */}
      <div className="absolute bottom-4 left-4 w-[42%] sm:w-[46%] max-w-[12.5rem] -rotate-3 rounded-xl border border-line bg-card p-2.5 shadow-[0_18px_40px_-18px_rgba(17,34,80,0.45)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-0 sm:bottom-5 sm:left-5">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 shrink-0 rounded-full bg-gradient-to-br from-secondary to-accent" />
          <span className="flex-1 space-y-1">
            <span className="block h-1.5 w-3/4 rounded-full bg-line" />
            <span className="block h-1.5 w-1/2 rounded-full bg-line" />
          </span>
        </div>
        <div className="mt-2.5 flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br from-primary via-secondary to-accent">
          <Megaphone size={22} className="text-white/85" strokeWidth={1.75} />
        </div>
        <div className="mt-2 flex items-center gap-2.5 text-muted">
          <Heart
            size={13}
            className="transition-colors duration-300 group-hover:fill-accent group-hover:text-accent"
          />
          <MessageCircle size={13} />
          <Send size={13} />
          <Bookmark size={13} className="ml-auto" />
        </div>
      </div>
    </div>
  );
}
