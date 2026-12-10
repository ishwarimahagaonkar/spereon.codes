// Shared motion values (SKILL.md B7): weighted, decelerating, never a
// browser default curve.
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  /** layout and position changes */
  layout: 0.5,
  /** colour and opacity shifts on hover */
  hover: 0.3,
  /** sections rising into view */
  reveal: 0.7,
} as const;

/** Distance sections rise while revealing (Spacing-400). */
export const REVEAL_Y = 32;

/** Fired on window once the splash screen hands over to the site. */
export const SITE_REVEALED_EVENT = "spereon:revealed";
