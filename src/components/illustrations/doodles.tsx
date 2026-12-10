"use client";

import { useId, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASE } from "@/lib/motion";

// Hand-drawn marks used around the site. All decorative: colour comes from
// `currentColor`, so set it with a text colour class.

type DoodleProps = { className?: string };

export function Sparkle({ className = "" }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Squiggle({ className = "" }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 8c5-8 10-8 15 0s10 8 15 0 10-8 15 0 10 8 15 0"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleArrow({ className = "" }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 40c10-22 28-32 50-30"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M44 3l11 7-9 10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Rough marker swipe placed behind a highlighted word. */
export function Highlighter({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 200 40"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 13C44 5 122 3 194 9c4 8 3 18-3 25-61 5-128 5-183 0C2 28 2 20 7 13Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * A dashed line revealed by a mask sliding across it (transform only, never
 * stroke-dashoffset). `trigger="mount"` follows `play`; `trigger="view"`
 * plays once when the path scrolls into view.
 */
export function DashedPath({
  d,
  viewBox,
  className = "",
  play = true,
  delay = 0,
  trigger = "mount",
  vertical = false,
  stretch = false,
  strokeWidth = 2.5,
}: DoodleProps & {
  d: string;
  viewBox: string;
  play?: boolean;
  delay?: number;
  trigger?: "mount" | "view";
  vertical?: boolean;
  /** Fill the box in both directions (for lines that span a layout). */
  stretch?: boolean;
  strokeWidth?: number;
}) {
  const id = `dash${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  // Watch the visible SVG: elements inside <mask> are never laid out, so
  // they cannot report being in view themselves.
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const go = trigger === "view" ? inView : play;
  const [, , w, h] = viewBox.split(" ").map(Number);
  const hidden = vertical ? { y: -h } : { x: -w };
  const shown = vertical ? { y: 0 } : { x: 0 };

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      fill="none"
      preserveAspectRatio={stretch ? "none" : undefined}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse">
          <motion.rect
            width={w}
            height={h}
            fill="white"
            initial={hidden}
            animate={go ? shown : hidden}
            transition={{ duration: 1.2, delay, ease: EASE }}
          />
        </mask>
      </defs>
      <path
        mask={`url(#${id})`}
        d={d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray="2 10"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const LOOP =
  "M48 236C22 120 150 34 262 64c96 26 126 142 60 214-58 64-170 70-206 12-30-48 14-116 84-118 70-2 120 46 116 98";

/** The dashed loop that echoes the S in the logo. */
export function DashedLoop(props: DoodleProps & { play?: boolean; delay?: number; trigger?: "mount" | "view" }) {
  return <DashedPath d={LOOP} viewBox="0 0 400 400" {...props} />;
}

// Fixed tear heights so server and client draw the same edge.
const TEAR = [14, 22, 10, 18, 24, 12, 20, 9, 16, 23, 11, 19, 13, 21, 8, 17];

// Top edge left to right, then the torn edge back from right to left.
function tearPath(offset: number) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const k = 40 - i;
    return `L${k * 30} ${TEAR[k % TEAR.length] + offset}`;
  });
  return `M0 0H1200${pts.join("")}Z`;
}

/**
 * Torn paper edge where the page meets the navy closing band. Sits at the
 * top of the band and is filled with the page colours, so the band looks
 * torn out of the page.
 */
export function TornEdge({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 1200 32"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path d={tearPath(4)} className="fill-surface-raised" />
      <path d={tearPath(0)} className="fill-paper" />
    </svg>
  );
}
