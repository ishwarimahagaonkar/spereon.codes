"use client";

import type { CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { DashedLoop, Sparkle } from "@/components/illustrations/doodles";
import {
  AdCard,
  CalendarCard,
  ChartCard,
  ListingCard,
  ReelCard,
} from "@/components/illustrations/marketing-cards";
import { useSiteRevealed } from "@/lib/use-site-revealed";

// Card layout in % of the square deck: centre point, width and tilt.
// Order is the deal order and the stacking order.
const cards = [
  { Card: ReelCard, cx: 31, cy: 40, w: 34, rot: -6 },
  { Card: AdCard, cx: 72, cy: 30, w: 36, rot: 5 },
  { Card: ChartCard, cx: 50, cy: 64, w: 30, rot: -4 },
  { Card: CalendarCard, cx: 22, cy: 80, w: 30, rot: 6 },
  { Card: ListingCard, cx: 76, cy: 76, w: 36, rot: -3 },
];

// The last card lands after (cards - 1) × 80ms + 500ms.
const LOOP_DELAY = (cards.length - 1) * 0.08 + 0.5;

/**
 * The hero illustration: a deck of marketing stickers dealt out around the
 * dashed loop from the logo. Waits for the splash screen so the deal is seen.
 */
export function HeroDeck() {
  const revealed = useSiteRevealed();
  const reduce = useReducedMotion();
  const dealt = revealed || Boolean(reduce);

  return (
    <div
      aria-hidden="true"
      data-dealt={dealt}
      className="deck relative mx-auto aspect-square w-full max-w-lg"
    >
      <DashedLoop
        play={dealt}
        delay={reduce ? 0 : LOOP_DELAY}
        className="absolute inset-0 h-full w-full text-cobalt/40"
      />

      <Sparkle className="absolute top-2 left-8 h-6 w-6 text-sun" />
      <Sparkle className="absolute top-1/2 right-0 h-4 w-4 text-coral" />
      <Sparkle className="absolute bottom-0 left-1/2 h-5 w-5 text-sky" />

      {cards.map(({ Card, cx, cy, w, rot }, i) => (
        <div
          key={i}
          className="deck-card"
          style={{ "--cx": cx, "--cy": cy, "--w": w, "--rot": `${rot}deg`, "--i": i } as CSSProperties}
        >
          <Card rotate={rot} />
        </div>
      ))}
    </div>
  );
}
