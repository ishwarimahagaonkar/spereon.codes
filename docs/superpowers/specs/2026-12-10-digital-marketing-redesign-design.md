# Spereon redesign: digital marketing first, "sticker studio" direction

Date: 2026-12-10
Status: draft for approval
Rules: `C:\Users\Ishwari\Downloads\SKILL.md` (landing-page-design) is followed strictly. Where this doc and SKILL.md disagree, SKILL.md wins unless the user said otherwise.

---

## 1. Intent and why

Spereon.codes today reads as a software company that also does marketing. The hero says "Building Software That Helps Businesses Grow" and the subheading sells monthly software subscriptions. The owner wants the reverse: **digital marketing is the main offer**, and software products, SaaS and market research sit behind it as supporting divisions.

The message to land: *Spereon helps businesses grow through creativity, strategy, technology and data.*

The look should be creative, illustration-led, professional but playful, and memorable, without sliding into a generic agency template. The existing site is transformed, not replaced: every route, feature and piece of real information stays.

**Primary action across the site:** book a free consultation (`/contact`). This is the existing offer, kept as is.

**Audience (assumption, user did not specify):** growing businesses in general, with banquet halls, wedding venues and event spaces as the featured specialty. This follows the user's own framing ("help businesses grow") and keeps the existing venue content. If the user later says venues are the core audience, the hero copy and the size of the banquet section change; the design system does not.

## 2. Goals, non-goals, anti-goals

**Goals**
- Digital marketing gets the strongest visual weight on the homepage, the services page and its own page.
- One cohesive illustration language across every page.
- Every SKILL.md rule met: type styles, spacing tokens, radii, flat backgrounds, Phosphor icons, B7 motion, B11 tagline reveal, B10 ship list.
- Fully responsive, checked at 390px.
- Software, SaaS and research stay one click away and look like part of the same site.

**Non-goals**
- Wiring the contact form or the footer newsletter to a real backend (both are simulated today; they stay simulated).
- New routes, a CMS, blog content changes, or re-enabling Careers in the nav.
- Commissioned painted illustration, 3D, WebGL or particle effects.
- Stock photography of people.

**Anti-goals (failure even if it "works")**
- Looks like a template: rows of identical icon cards, centred blobs, generic stock faces.
- Background gradients, glow blobs, shimmer buttons (all banned by SKILL.md B4).
- Invented numbers, testimonials or client logos shown on the live site.
- A heavier, slower site on phones.
- Losing a page, a link, the products, the splash screen, the theme toggle, the contact form prefill (`?demo=`, `?role=`), or existing SEO metadata.

## 3. Constraints

- **Stack:** Next.js 16.2 (App Router, Turbopack), React 19, Tailwind CSS 4, Framer Motion 12, next-themes. Per `AGENTS.md`, read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code (fonts, metadata, `opengraph-image`, JSON-LD).
- **Fonts:** one typeface. Inter and Space Grotesk are removed.
- **Icons:** Phosphor (`@phosphor-icons/react`). Lucide is removed once nothing imports it. Social icons stay custom (`social-icons.tsx`).
- **Dark mode backgrounds:** only `#000000 #181818 #1F1F1F #272727 #313131 #131209`.
- **Gradients:** only on the hero heading text (B5). Current code has about 99 gradient, blob or lucide usages across 36 files; all go.
- **Motion:** only `transform` and `opacity`; base curve `cubic-bezier(0.22,1,0.36,1)`; no unthrottled scroll listeners (the current navbar uses one and must change).
- **Copy:** no hyphens or dashes inside copy, sentence case for headings and buttons, no banned filler words, no orphans (`text-wrap: balance` on headings, `pretty` on body).
- **Facts:** nothing invented on the live site (B8).
- **Git:** work happens on a new branch off `main`; nothing is committed or pushed unless the user asks.

## 4. Inspiration analysis (Pinterest board, all 10 pins reviewed)

| Pin | What was taken | What was left |
|---|---|---|
| Selo | Highlighter mark behind one headline word; dashed doodle path looping around content; sparkles | Pastel gradient background (banned), stock photos |
| Indigo (video) | A fanned card deck that carries through sections; one loud accent on a calm base; one signature section transition | Condensed caps (font not allowed) |
| Designjoy | Cut-paper shapes with white sticker outlines on off-white; floating pill nav; quote in large type | — |
| relab | One headline word set apart; cards that carry personality | Stock creator photos, follower counts we cannot back up |
| Marketing is our art | Playful, handmade spirit; doodles | Pixel font (one typeface rule), pink/green palette |
| dgrees.studio (video) | **One pinned illustration that changes per numbered statement as you scroll** (the storytelling centrepiece) | Pixel style, glitch effect |
| Notosan (video) | Illustration that leads the reader chapter by chapter | Painted scenes (needs a commissioned illustrator) |
| Rocket (video) | The visual reacts to scroll | Particle/WebGL rendering |
| ChainGPT | — | Dark 3D tech mood |
| Portfolio collage | Tactile "laid out on a desk" collage of real work | Photographic props |

## 5. Approaches considered

1. **Sticker studio (chosen by the user).** Cut-paper sticker illustrations drawn in code (SVG), a dashed doodle path that echoes the S in the logo, fanned card decks, and one pinned illustration that changes for each chapter. Playful but trustworthy; fully buildable in code; light on performance.
2. **Pixel play.** Pixel icons on a grid with glitch transitions (dgrees, Marketing is our art). Very memorable, but retro and quirky; harder for a venue owner or SME to read as a serious partner.
3. **Illustrated world.** Painted scene narrative (Notosan). Most striking, but only works with commissioned artwork; an imitation in code would look cheap.

## 6. Design system

### 6.1 Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` (page bg) | `#FBF8F1` | `#131209` | Page background |
| `surface` | `#FFFFFF` | `#1F1F1F` | Cards, nav pill |
| `surface-raised` | `#F3EEE3` | `#272727` | Insets, chips |
| `line` | `#E7E0D1` | `#313131` | Borders, dividers |
| `ink` | `#112250` | `#F5F2EA` | Main text (navy is the brand) |
| `muted` | `#5A6072` | `#A8A49A` | Secondary text |
| `cobalt` | `#274690` | `#4F7FFF` | Links, active nav, focus ring (light uses the darker blue for contrast) |
| `sky` | `#4F7FFF` | `#4F7FFF` | Illustration fills, accents |
| `sun` | `#FFC94A` | `#FFC94A` | Highlighter mark, stickers, dark mode primary button |
| `coral` | `#FF6B57` | `#FF6B57` | Illustration only, never text |
| `navy-block` | `#112250` | `#181818` | Final CTA block, footer |

- All fills flat. Shadows allowed (they are not gradients).
- **Primary button:** light = `ink` navy background, white text (contrast about 14:1). Dark = `sun` background, `#131209` text. `#4F7FFF` with white text fails WCAG AA for 16px text, so it is not used for button fills.
- Hero heading uses the B5 text gradient: light `#000000 → #666666`, dark `#FFFFFF → #9B9B9B`, left to right.

### 6.2 Typography

- **Poppins only**, weights 400, 500, 600, 700, loaded with `next/font/google`. Closest match to the logo wordmark. No italics, nothing above 700.
- Text styles from SKILL.md B1 are defined once in `globals.css` as classes (`heading-1` … `heading-6`, `title-1` … `title-5`, `body-1` … `body-6`, `button-lg` … `button-xsm`, `caption-1` … `caption-5`) and used everywhere instead of loose size and weight utilities.
- One added style, per the SKILL.md rule for new styles: **Body 7** = `text-lg`, 18/28, Regular (`body-7`), for hero and section subheadings on desktop.
- Responsive headings swap named styles, never arbitrary sizes. Hero: `heading-3` (36px) below `sm`, `heading-2` (48px) from `sm`, `heading-1` (60px) from `lg`. Section headings: `heading-4` → `heading-2`.
- Headings: `text-wrap: balance`. Body: `text-wrap: pretty`.
- Hero heading and subheading: `max-width: 680px`, line breaks placed by hand at meaningful points (desktop), natural wrap on mobile.

### 6.3 Spacing and radius

- Spacing uses only SKILL.md B2 tokens, which map to Tailwind steps `0, 0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24`. Steps such as `5`, `7`, `9`, `14` and arbitrary values are not used. The container's 20px side padding becomes 16px (mobile) and 32px (from `sm`).
- Main buttons: 8px vertical, 12px horizontal, `rounded-full`.
- Radii from Tailwind only; nested shapes follow `inner = outer − gap` when the gap is under 32px and the result is above 2.
- Cards: borders all around or none.

### 6.4 Illustration kit (React SVG components, `src/components/illustrations/`)

- **Sticker:** any shape drawn with a thick white outline underneath (SVG stroke, `paint-order: stroke`) and a soft navy shadow. Slight rotation (between −6° and 6°).
- **Doodles:** dashed path, four-point sparkle, squiggle, hand-drawn arrow, scribble circle, highlighter swipe. Stroke in `ink` or `sky`.
- **Marketing mock stickers:** a reel (phone frame, play button, heart), an ad creative card, a Google Business listing card, a calendar with a booked date, a simple bar chart. **No numbers or ratings inside illustrations**, so nothing reads as a claim.
- **Chapter illustrations (four):** Creativity = scissors cutting a paper star; Strategy = folded map with a dashed route and pin; Technology = browser window with a cursor and connected plugs; Data = bar chart under a magnifier.
- **Division stickers:** Software = phone showing an app screen; SaaS = stacked layers with a refresh loop; Research = magnifier over a pie chart; Banquet = arched hall facade with string lights and a calendar.
- **Torn paper edge:** one SVG edge used only where the page meets the navy final CTA block. This is the single signature transition.
- **The path:** a dashed line motif that echoes the S in the logo. It appears in the hero loop, the how it works steps and the final CTA, as separate decorative segments revealed on entry (not one continuous page-long path).

### 6.5 Motion (SKILL.md B7)

- Base curve `cubic-bezier(0.22,1,0.36,1)`; 500ms for position; hover colour and opacity 300ms.
- **Hero load:** the card deck starts stacked, then deals out into a fan (rotate and translate), 80ms stagger. The dashed loop reveals through a moving mask (transform), not `stroke-dashoffset`.
- **Pinned chapter (desktop, `lg` and up):** the illustration panel is sticky; the active chapter is set by `IntersectionObserver` on each statement; the outgoing illustration scales to 0.92 and fades, the incoming scales to 1, rotates from −4° to 0° and fades in. Below `lg`: no pinning, each statement shows its own illustration inline.
- **Scroll reveals:** sections rise 32px and fade in over 700ms, once.
- **Tagline reveal (B11):** words start at 30% opacity and reach full colour one at a time in reading order as they cross a trigger line; driven by a `requestAnimationFrame` throttled scroll reading or per-word `IntersectionObserver`.
- **Stickers on hover:** rotate a few degrees and lift 4px.
- **Buttons:** hover background shift; active `scale(0.98)`; visible focus ring (2px `cobalt`, 2px offset).
- **Nav:** floating pill (see 7.1). Scrolled state from an `IntersectionObserver` sentinel, replacing the current scroll listener. Mobile menu: full height panel, strong blur, links rise 24px and fade, 60ms apart, whole sequence capped at 400ms; the menu icon morphs between its two states.
- **Reduced motion:** movement replaced by plain opacity; the deck shows fanned at once; the chapter becomes a static stack; the tagline shows at full colour.

## 7. Pages

### 7.1 Shared

- **Navigation:** compact pill floating 16px below the top edge, centred, sized to content, translucent `surface` with backdrop blur. Logo, links, theme toggle, primary button (`button-sm`) "Book a free consultation". Links: **Marketing** (`/services/digital-marketing`, new, first), Services, Products, Blog, Contact. Current page indicated. Careers stays hidden.
- **Footer:** same content and links (divisions with marketing first, products, company, resources, newsletter, contact details, socials, privacy, terms). Restyled on `navy-block`, Phosphor icons.
- **Splash screen:** kept with its behaviour; its gradients and off-brand blues (`#2563EB`, `#60A5FA`) are replaced with flat brand colours.
- **Skip to content** link added.

### 7.2 Homepage (`/`)

Layout recommendation: **A, classic hero plus sections**, with one long-form storytelling chapter borrowed from B. The offer is understandable from a hero visual, and the page still has to route people to three other divisions, which a pure long-form story would bury.

Outline:
1. Nav
2. **Hero** (copy in section 8): headline, subheading, one primary button, one proof line, the dealt card deck on a dashed loop
3. **Four forces chapter:** "Growth needs four things working together", pinned illustration that changes for Creativity, Strategy, Technology, Data (problem to solution)
4. **Marketing services board** (benefits): mixed-size sticker tiles, banquet and hospitality as the largest tile
5. **Tagline reveal** (B11)
6. **How it works:** three steps along the dashed path
7. **Also from Spereon:** Software products, SaaS subscriptions, Market research; same sticker language, smaller and quieter, every link kept
8. **Proof:** stats strip and testimonials appear only when real data exists in `data.ts` (hidden while empty)
9. **FAQ** (section 8)
10. **Final CTA:** a full-width `navy-block` band that runs straight into the footer, with the torn paper edge along its top; same button as the hero (on navy it uses the `sun` button style); risk reversal line
11. Footer

The current `Stats` content ("4 core service areas", "3 flagship products", "7 step delivery process", "100% code ownership") is removed from the homepage: it is not marketing proof, and "100% code ownership for clients" conflicts with the note in `data.ts` that Spereon does not take custom client development. It stays on About until the user decides.

### 7.3 Digital marketing (`/services/digital-marketing`)

The richest page on the site.
1. **Hero:** "Back to home" link kept; eyebrow "Digital marketing"; headline "Ideas that turn into enquiries." (evolves the existing "Ideas that turn into impact"); one button; sticker collage of marketing work
2. **Services board:** all seven services with one benefit line each and a mini sticker each
3. **Capabilities:** the existing four (creative strategy, content creation, audience targeting, performance optimisation), restyled as a numbered list with stickers
4. **Banquet and hospitality:** existing copy, audience chips and seven venue services kept; `id="banquet"` anchor kept; venue illustration; "Grow your venue with us" button
5. **Tagline reveal** (venue line, section 8)
6. **How it works** (shared component)
7. **FAQ** (shared)
8. **Final CTA**

### 7.4 Other pages

- **Services index:** divisions grid restyled; marketing as a full-width featured tile with its sticker collage, the other three in a row.
- **Software development, SaaS, Market research:** same structure as today (division hero, products, other divisions, CTA), each with its division sticker. Copy kept except hyphen and dash cleanup.
- **Products and product detail:** carousels and real screenshots kept; restyled frames and type.
- **About:** layout restyled; subtitle updated to the marketing-first positioning (section 8); mission and vision kept.
- **Contact:** form, validation, `?demo=` and `?role=` prefill and simulated submit kept; inputs restyled; error and success states follow B8 wording.
- **Blog, blog post, careers, privacy, terms:** restyled only.
- **404:** branded, with a "lost map" sticker and a way home.

### 7.5 Ship requirements (B10)

| Item | Today | Plan |
|---|---|---|
| Privacy and terms links | Yes | Keep |
| Branded 404 | Basic | Restyle with illustration |
| Form validation | Yes | Keep |
| Skip to content | No | Add |
| Cookie consent | No analytics found in code | Not needed now (see open items) |
| Favicon | Yes | Keep |
| Title, description | Yes, software-first | Rewrite marketing-first |
| `og:image` | Missing | Add a generated `opengraph-image` in the new style |
| FAQ and Organization JSON-LD | No | Add on home and marketing page |
| Alt text, semantic HTML | Mostly | Audit while restyling |
| 390px check | — | Every page, no horizontal overflow, primary button visible on first screen |

## 8. Copy package (SKILL.md output format)

All copy follows A5 and B1/B8: sentence case, no hyphens or dashes, no banned words, no invented facts.

### Hero (homepage)
- **Eyebrow** (`caption-3`): Digital marketing for growing businesses
- **Headline** (`heading-1`, highlighter on "chosen"):
  Get found online.
  Get chosen offline.
  *Alternative if a less local angle is wanted:* "Grow your business / without guesswork."
- **Subheading** (`body-3` on mobile, `body-7` from `lg`): Spereon plans, creates and runs your digital marketing. Creative content, a clear strategy, the right tools and honest numbers, working together to bring you more enquiries.
- **Primary button** (`button-md`): Book a free consultation
- **Proof line** (`caption-1`): Specialist marketing for banquet halls, wedding venues and event spaces. *(Replaced by a real stat or short review once the user provides one.)*

### Four forces chapter
- **Heading:** Growth needs four things working together.
- **01 Creativity.** Ideas worth stopping for. Posts, reels and ads that look like you and feel made for each platform.
- **02 Strategy.** A plan before a post. We start with your audience, goals and budget, then choose the channels that earn a place.
- **03 Technology.** The right tools, set up properly. Ad accounts, tracking and your Google Business Profile configured so every enquiry is captured.
- **04 Data.** Numbers that make decisions. We watch what brings enquiries, drop what does not and move budget to what works.

### Benefits (services board)
- **A feed that keeps showing up.** Social media management: planned, designed and published for you, in your brand's voice.
- **Videos people watch to the end.** Reels and short video, scripted and edited for each platform.
- **Ads that pay their way.** Performance marketing across social and search, targeted by location, interest and intent, and adjusted while it runs.
- **Found when people search.** SEO and content strategy that helps the right pages rank.
- **First on the map.** Google Business Profile optimisation and local SEO so nearby customers find you first.
- **Enquiries, not just likes.** Lead generation campaigns built around real enquiries.
- **Featured: Make your venue the first choice for every celebration.** Banquet and hospitality marketing for banquet halls, wedding venues and event spaces.

### Tagline reveal
- **Homepage** (`heading-2`): The right customers are already searching. We make sure they find you, trust you and choose you.
- **Marketing page:** Every celebration starts with a search. Make sure couples find your venue first.

### How it works
1. **Free consultation.** Tell us about your business, customers and goals. We will tell you honestly where marketing can help.
2. **A clear plan.** Channels, content, budget and what success looks like, written down before anything goes live.
3. **Launch and improve.** We run the campaigns, report what is working and keep refining.

### Final CTA
- **Heading:** Let's get your business found and chosen.
- **Text:** Book a free consultation. No obligation, just an honest look at where your next customers will come from.
- **Button:** Book a free consultation

### FAQ (homepage and marketing page)
1. **What happens in the free consultation?** We talk about your business, your customers and your goals, then share our honest view of which channels make sense for you. There is no obligation to continue.
2. **Which businesses do you work with?** Growing businesses that want more enquiries from the right people. We have a dedicated specialty in banquet halls, wedding venues and event spaces.
3. **Can I pick just one service?** Yes. You can start with a single channel, like social media or Google Business Profile, and add more when it makes sense.
4. **How much does it cost?** It depends on the channels and the amount of content you need. After the consultation you get a clear plan with the costs written down.
5. **How soon will I see results?** It depends on the channel. Paid campaigns can start bringing enquiries soon after launch, while SEO usually builds over several months. We set expectations in your plan.
6. **How will I know it is working?** We report on reach, engagement and enquiries, so you can see which channels bring customers and where the budget goes.
7. **Do you create the content?** Yes. We create posts, reels, ad creatives and copy. We may ask for photos, videos or access to your venue or business so the content feels like you.
8. **Do you also build software?** We build our own ready to use products, like StaffTrack HRMS and GlamPower salon management, available on subscription.
9. **Do you offer market research?** Yes. We run competitor analysis, market analysis and customer research to help you make better decisions.

### About subtitle (new)
Spereon helps businesses grow through creativity, strategy, technology and data: digital marketing first, backed by our own software products and market research.

### SEO / AEO
- **Index** the homepage and the marketing page (evergreen, search intent matches).
- **Homepage title:** Digital marketing for growing businesses | Spereon
- **Homepage meta description:** Spereon plans, creates and runs digital marketing: social media, reels, paid ads, local SEO and content, plus specialist marketing for banquet and wedding venues.
- **Marketing page title:** Digital marketing and venue marketing services | Spereon
- **Marketing page meta description:** Social media, reels, performance ads, SEO, Google Business Profile and lead generation, with specialist campaigns for banquet halls, wedding venues and event spaces.
- FAQ schema on both pages; Organization schema sitewide (name, Pune address, email, phone, social links from `siteConfig`).
- Layout `keywords` rewritten marketing-first; Open Graph and Twitter text rewritten; `og:image` added.

## 9. Build order

Per SKILL.md A6, section by section, on a new branch:

0. **Foundation:** Poppins, colour tokens, text style classes, spacing and radius rules, Phosphor, buttons, Reveal on the base curve, illustration primitives (sticker, doodles).
1. **Nav and footer.**
2. **Homepage hero.** Stop here and show the user screenshots (desktop and 390px) before going further.
3. Four forces chapter, services board.
4. Tagline reveal, how it works.
5. Also from Spereon, FAQ, final CTA.
6. Marketing page.
7. Services index and the three other division pages.
8. Products, about, contact, blog, careers, legal pages, 404, splash screen.
9. Ship checks: skip link, metadata, `og:image`, JSON-LD, 390px pass on every page, reduced motion, `npm run lint` and `npm run build`.

## 10. Left to the builder

- Exact drawing of each illustration within the kit in 6.4.
- Component structure and file names, and how lucide imports map to Phosphor icons (server components import from `@phosphor-icons/react/dist/ssr`).
- Nav active state when both "Marketing" and "Services" match a `/services/...` path (Marketing wins on its own page).
- Exact durations and staggers within the ranges in 6.5.
- Exact `muted` and `line` values if contrast checks need a nudge (keep warm, keep AA).

## 11. Open items and calls made without the user

**Calls made (user to check while reading):**
- Audience assumed: growing businesses in general, banquet as the featured specialty.
- New colours: sun yellow `#FFC94A`, coral `#FF6B57` (illustration only), warm paper `#FBF8F1`.
- Primary button is navy, not `#4F7FFF`, for contrast.
- Poppins as the single typeface.
- "Marketing" added as the first nav link.
- Proof sections hidden until real data exists; the hero proof line uses the banquet specialty instead.
- FAQ answers 1, 4 and 5 describe process ("no obligation", "costs written down", "expectations in your plan"); confirm they match how Spereon works.
- Homepage stats strip removed; "100% code ownership" left on About for the user to decide.

**Still open (user):**
- Real proof: client names or logos, results, reviews. Placeholders stay hidden until provided.
- The privacy policy mentions analytics cookies, but no analytics code exists. Either the policy text or the site needs updating; cookie consent is only needed if analytics is added.
