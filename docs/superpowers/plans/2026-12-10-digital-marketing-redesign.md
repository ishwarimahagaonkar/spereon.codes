# Digital marketing redesign: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild spereon.codes in the approved "sticker studio" direction with digital marketing as the primary offer, starting with the foundation, nav, footer and homepage hero (milestone 1, ends in a user review).

**Architecture:** New design tokens and named text styles live in `globals.css`; a compatibility layer restyles the old utility classes (`btn-primary`, `card-surface`, `tech-card`, `heading-gradient`, `blob`, …) flat, so pages not yet rebuilt stay coherent until their own milestone. Illustrations are React SVG components in `src/components/illustrations/`. A small rule checker script stands in for a test suite: it fails on SKILL.md violations in the files passed to it.

**Tech Stack:** Next.js 16.2 (App Router), React 19, Tailwind CSS 4, Framer Motion 12, next-themes, `next/font/google` (Poppins), `@phosphor-icons/react`.

**Spec:** `docs/superpowers/specs/2026-12-10-digital-marketing-redesign-design.md` (read it with this plan). Visual rules: `C:\Users\Ishwari\Downloads\SKILL.md`.

## Global Constraints

- Font: Poppins only, weights 400/500/600/700, normal style only.
- Text only through the named style classes from spec 6.2 (`heading-1` … `caption-5`, plus `body-7`).
- Spacing: Tailwind steps `0, 0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24` only for padding, margin, gap, space.
- Main buttons: `py-2 px-3`, `rounded-full`; active `scale(0.98)`; focus ring 2px cobalt, 2px offset.
- Colours: exactly the table in spec 6.1. No background gradients; the only gradient is the hero heading text (light `#000000 → #666666`, dark `#FFFFFF → #9B9B9B`).
- Motion: `cubic-bezier(0.22,1,0.36,1)`; 500ms position, 300ms colour/opacity hover; animate only transform and opacity; no `window.addEventListener('scroll')`.
- Icons: Phosphor only in new or rebuilt files; server components import from `@phosphor-icons/react/dist/ssr`.
- Copy: exact strings from spec section 8; no hyphens or dashes in copy; sentence case.
- No invented facts on the page; no numbers inside illustrations.
- Next.js: check `node_modules/next/dist/docs/` before using an API (fonts guide already read: `next/font/google` API unchanged).
- Git: work on branch `redesign/digital-marketing`; do not commit or push unless the user asks.

## Review Focus

1. **390px wide screen:** the fanned hero deck and the floating nav must not cause horizontal scroll; the primary button stays on the first screen. (Task 7, step 5.)
2. **Reduced motion:** the deck appears already fanned, nav links appear without movement, nothing stays invisible. (Task 7, step 6; Task 5, step 4.)
3. **Dark mode:** every new token flips; stickers keep their white outline; the primary button turns `sun` with dark text. (Task 7, step 7.)
4. **Keyboard:** the skip link is the first tab stop; nav links and buttons show the focus ring; the mobile menu closes on Escape and returns focus to the toggle. (Task 5, step 4.)
5. **Pages not yet rebuilt:** every other route still renders without errors and without gradients or blobs after the compatibility layer lands. (Task 2, step 4.)

---

### Task 1: Branch and design rule checker

**Files:**
- Create: `scripts/check-design.mjs`
- Modify: `package.json` (add `"check:design": "node scripts/check-design.mjs"`)

**Interfaces:**
- Produces: `npm run check:design -- <files or dirs…>`; exits 0 when clean, 1 with `path:line rule` lines otherwise. A line containing `design-allow` is exempt.

- [ ] **Step 1:** `git switch -c redesign/digital-marketing`
- [ ] **Step 2: Write the checker.** Rules, each a regex over every line of `.ts`, `.tsx`, `.css` files under the given paths:
  - `gradient` (case-insensitive)
  - `lucide-react`
  - `text-\[`, `rounded-\[`, `font-size:\s*\d`
  - `\bitalic\b`, `font-black`, `font-extrabold`, `font-weight:\s*(800|900)`
  - `\b(Inter|Space_Grotesk|Roboto|Arial|Helvetica|Open Sans)\b`
  - off-scale spacing: `\b-?(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-(1\.5|2\.5|3\.5|5|7|9|11|14|28|32|36|40|44|48|52|56|60|64|72|80|96|px|\[)`
  - default easing: `\bease-(in|out|in-out|linear)\b`, `["'](easeOut|easeIn|easeInOut|linear)["']`, `transition:[^;]*\b(ease|linear)\b`
  - `addEventListener\(\s*["']scroll`
  - `—` on a line that does not start (after whitespace) with `//`, `*` or `/*`
- [ ] **Step 3: Prove it fails on old code.** Run `npm run check:design -- src/components/sections/hero.tsx`. Expected: exit 1, reporting at least `lucide-react`, `gradient` and `easeOut`.
- [ ] **Step 4:** `npm install @phosphor-icons/react` and confirm it appears in `dependencies`.

### Task 2: Foundation: font, tokens, text styles, buttons, compatibility layer

**Files:**
- Modify: `src/app/layout.tsx` (fonts only; metadata waits for the ship task)
- Modify: `src/app/globals.css`

**Interfaces:**
- Produces: CSS variables and Tailwind colours `paper surface surface-raised line ink muted cobalt sky sun coral navy-block`; legacy names `background foreground card accent secondary primary navy` aliased to the new tokens; classes `heading-1…6 title-1…5 body-1…7 button-lg button-md button-sm button-xsm caption-1…5`, `text-hero-gradient`, `btn-primary`, `btn-secondary`, `btn-sun`, `container-site`, `focus-ring`; CSS var `--ease-base: cubic-bezier(0.22,1,0.36,1)`.

- [ ] **Step 1: Fonts.** Replace Inter and Space Grotesk with `Poppins({ subsets: ["latin"], weight: ["400","500","600","700"], style: ["normal"], variable: "--font-poppins", display: "swap" })`; `--font-sans` and `--font-display` both point at it.
- [ ] **Step 2: Tokens.** `:root` holds the light column of spec 6.1; `.dark` holds the dark column, except `--navy-block`, which flips only under `html.dark` (so sections forced `.dark` on navy keep navy). Map old names: `--background→paper`, `--foreground→ink`, `--card→surface`, `--color-accent→cobalt`, `--color-navy→navy-block`.
- [ ] **Step 3: Styles and compatibility layer.** Text style classes exactly as spec 6.2 (size from the Tailwind theme variables, paired line height, weight). Buttons per Global Constraints; `btn-primary` = ink fill, white text, hover `#274690`; in dark mode `btn-primary` uses `sun` with `#131209` text; `btn-sun` = sun fill everywhere. Restyle flat: `card-surface`, `tech-card`, `tech-icon` (hover flat cobalt), `eyebrow-rule`, `heading-gradient` (becomes flat `cobalt` text). Neutralise: `.blob`, `.glow-pulse`, `.bg-grid` → `display: none`. `container-site` padding 16px, 32px from `sm`. `body { text-wrap: pretty }`, headings `text-wrap: balance`. Hero gradient class carries `design-allow`.
- [ ] **Step 4: Verify.** `npm run check:design -- src/app/globals.css src/app/layout.tsx` exits 0. `npm run build` passes. In the browser, `/`, `/services/digital-marketing`, `/products/stafftrack-hrms`, `/contact`, `/about` render with Poppins, no blobs, no console errors.

### Task 3: Icons

**Files:**
- Modify: `src/components/icon.tsx`, `src/components/theme-toggle.tsx`

**Interfaces:**
- Consumes: `@phosphor-icons/react`.
- Produces: `Icon({ name: string; size?: number; className?: string; weight?: IconWeight })`, same names as today's `iconMap` keys, now rendering Phosphor equivalents; default weight `"duotone"`.

- [ ] **Step 1:** Map every existing `iconMap` key to its closest Phosphor icon (e.g. Megaphone→Megaphone, CodeXml→Code, Layers→Stack, ChartColumn→ChartBar, Lightbulb→Lightbulb, PenTool→PenNib, Target→Target, ChartLine→ChartLine).
- [ ] **Step 2:** Theme toggle uses Phosphor `Sun`/`Moon`, sized `h-10 w-10`, focus ring, hover via base curve.
- [ ] **Step 3: Verify.** `npm run check:design -- src/components/icon.tsx src/components/theme-toggle.tsx` exits 0; build passes; division cards still show icons.

### Task 4: Motion helpers and illustration primitives

**Files:**
- Create: `src/lib/motion.ts`
- Modify: `src/components/reveal.tsx`
- Create: `src/components/illustrations/sticker.tsx`, `doodles.tsx`, `marketing-cards.tsx`

**Interfaces:**
- Produces:
  - `EASE: [0.22, 1, 0.36, 1]`, `DUR = { layout: 0.5, hover: 0.3, reveal: 0.7 }`, `REVEAL_Y = 32` from `src/lib/motion.ts`.
  - `Reveal`, `RevealX`, `Stagger`, `StaggerItem` keep their props; they now use `EASE`, `DUR.reveal`, `REVEAL_Y`.
  - `Sticker({ children, rotate?: number; className?: string })`: white 6px outline effect and soft navy shadow around its child; hover lifts 4px and eases rotation toward 0 (transform only).
  - `Sparkle({ className })`, `Squiggle({ className })`, `DoodleArrow({ className })`, `DashedLoop({ className; reveal?: boolean })`, `Highlighter({ className })`: inline SVGs, `currentColor` strokes, `aria-hidden`.
  - `ReelCard`, `AdCard`, `ListingCard`, `CalendarCard`, `ChartCard`: each `({ className })`, a small flat SVG/HTML mock with no numbers or ratings, wrapped in `Sticker`.
- [ ] **Step 1:** Write the files above. `DashedLoop` reveals with a mask that translates (transform), never `stroke-dashoffset`.
- [ ] **Step 2: Verify.** `npm run check:design -- src/lib/motion.ts src/components/reveal.tsx src/components/illustrations` exits 0; `npx tsc --noEmit` passes.

### Task 5: Navigation and skip link

**Files:**
- Modify: `src/components/navbar.tsx`, `src/app/layout.tsx` (skip link, `id="main"` on `<main>`)

**Interfaces:**
- Consumes: `Logo`, `ThemeToggle`, `EASE`, `DUR`.
- Produces: `Navbar()` (no props). Links `[{ href: "/services/digital-marketing", label: "Marketing" }, { href: "/services", label: "Services" }, { href: "/products", label: "Products" }, { href: "/blog", label: "Blog" }, { href: "/contact", label: "Contact" }]`.

- [ ] **Step 1: Desktop.** Fixed pill 16px from the top, centred, sized to content, translucent `surface` + `backdrop-blur`, border all round, `rounded-full`. Logo, links (`title-4`), theme toggle, `btn-primary button-sm` "Book a free consultation". Active link: exact match for Marketing; `startsWith("/services")` for Services only when not on the Marketing page; others `startsWith`. Active style: cobalt text plus a `sun` underline mark. Scrolled state (stronger surface + shadow) comes from an `IntersectionObserver` on a 1px sentinel at the top of `<body>`.
- [ ] **Step 2: Mobile (below `lg`).** Toggle button with two drawn lines that rotate into an X (transform, base curve). Panel: full height, `paper` at 95% opacity, `backdrop-blur-xl`. Links rise 24px and fade in, 60ms apart, total capped at 400ms; primary button last. Escape closes and returns focus to the toggle; route change closes; body scroll locked while open.
- [ ] **Step 3: Skip link.** First element in `<body>`: "Skip to content" → `#main`, visually hidden until focused.
- [ ] **Step 4: Verify.** `npm run check:design -- src/components/navbar.tsx src/app/layout.tsx` exits 0. In the browser: first Tab shows the skip link; nav links show the focus ring; at 390px the menu opens full height, Escape closes it and focus returns to the toggle; with reduced motion emulated, links appear without movement; `/services/digital-marketing` marks only Marketing active.

### Task 6: Footer

**Files:**
- Modify: `src/components/footer.tsx`

**Interfaces:**
- Consumes: `divisions`, `products`, `siteConfig`, `Logo`, social icons, `EASE`.
- Produces: `Footer()` (no props), same links and content as today.

- [ ] **Step 1:** Restyle on `navy-block` with named text styles and Phosphor (`EnvelopeSimple`, `Phone`, `MapPin`, `PaperPlaneTilt`). Newsletter: same validation; error text "Enter a valid email address, like name@company.com."; success text "You're subscribed. Look out for our next update." (no tick emoji, no exclamation). Copy with dashes rewritten without them.
- [ ] **Step 2: Verify.** `npm run check:design -- src/components/footer.tsx` exits 0; invalid email shows the inline error; valid email shows the success line; every footer link resolves (no 404).

### Task 7: Homepage hero

**Files:**
- Modify: `src/components/sections/hero.tsx`
- Create: `src/components/sections/hero-deck.tsx`

**Interfaces:**
- Consumes: `Sticker`, doodles, marketing cards, `EASE`, `DUR`.
- Produces: `Hero()` (no props), used by `src/app/page.tsx` unchanged.

- [ ] **Step 1: Copy and layout.** Exact strings from spec 8 "Hero (homepage)". Two columns from `lg` (text left, deck right); stacked below. Eyebrow `caption-3` with a small sparkle. Headline `heading-3` → `sm:heading-2` → `lg:heading-1`, `text-hero-gradient`, max width 680px, desktop break after "online."; `Highlighter` in `sun` sits behind "chosen" (text stays above it). Subheading `body-3` → `lg:body-7`, `muted`, max width 680px. One `btn-primary button-md` "Book a free consultation" → `/contact`. Proof line `caption-1` with a Phosphor `Confetti` icon. Headline and text render visible on the server (no opacity 0 start on text); only the deck animates.
- [ ] **Step 2: Deck.** `HeroDeck` places `ReelCard`, `AdCard`, `ListingCard`, `CalendarCard`, `ChartCard` around a `DashedLoop` with sparkles. On mount the cards start stacked at the centre and deal into a fan (each its own rotate and translate), 80ms apart, `DUR.layout`-based on `EASE`; the loop reveals after the last card. Under reduced motion the fan shows at once.
- [ ] **Step 3: Page background.** The hero sits on flat `paper`; the old blob and radial layers are gone.
- [ ] **Step 4: Static check.** `npm run check:design -- src/components/sections/hero.tsx src/components/sections/hero-deck.tsx` exits 0; `npm run lint` and `npm run build` pass.
- [ ] **Step 5: 390px.** In the browser at 390×844: `document.documentElement.scrollWidth <= window.innerWidth` is true, the headline wraps without orphans, the primary button is visible without scrolling.
- [ ] **Step 6: Reduced motion.** With `prefers-reduced-motion: reduce` emulated, the deck is fanned on first paint and every element is visible.
- [ ] **Step 7: Dark mode.** Toggle dark: page `#131209`, heading gradient white to `#9B9B9B`, primary button `sun` with dark text, stickers keep their white outline.

### Task 8: Review checkpoint

- [ ] **Step 1:** Screenshot the homepage hero at 1280×800 and 390×844, light and dark, with the nav visible; show the user and stop for feedback before milestone 2.

---

## Later milestones (planned in detail after the hero review)

Each follows the same pattern: build, `check:design` on touched files, lint and build, browser check at 1280 and 390, reduced motion, dark mode.

- **M2 Homepage body:** four forces pinned chapter (`IntersectionObserver` per statement; static stack below `lg`), services sticker board (banquet tile largest, links to `/services/digital-marketing#banquet`), tagline reveal component (`TaglineReveal({ text: string })`, per word, rAF-throttled), how it works on the dashed path, "Also from Spereon", marketing FAQ (`src/lib/marketing.ts` holds the 9 Q&As from spec 8), proof sections rendering only when `stats`/`testimonials` hold real data, final CTA band with torn paper edge joined to the footer. Remove `Divisions`/`Stats` from `/`.
- **M3 Marketing page:** hero "Ideas that turn into enquiries.", seven service board, capabilities list, banquet section (`id="banquet"` kept), venue tagline, how it works, FAQ, CTA.
- **M4 Services index and the three other divisions:** featured marketing tile, division stickers, copy cleanup.
- **M5 Remaining pages:** products, product detail, about (new subtitle from spec 8), contact, blog, blog post, careers, privacy, terms, 404 with illustration, splash screen recoloured flat.
- **M6 Ship:** metadata and keywords from spec 8, `opengraph-image`, FAQ and Organization JSON-LD (read `02-guides/json-ld.md` and `01-getting-started/14-metadata-and-og-images.md` first), remove the compatibility layer and `lucide-react`, `npm run check:design -- src` exits 0, lint, build, full 390px pass.
