---
name: Anchor Landscapes
description: Light, calm, premium. Warm ivory, forest green and charcoal, Cormorant Garamond with Manrope, square corners, restrained motion. Client brief of 5 Dec 2026.
colors:
  canvas: "#f4f1e9"
  surface: "#e7eae1"
  raised: "#fbfaf6"
  fg: "#26312b"
  heading: "#233d32"
  dim: "#4f5c53"
  line: "rgb(38 49 43 / 0.16)"
  accent: "#233d32"
  accent-fg: "#2e5a45"
  on-accent: "#f4f1e9"
  sage: "#788878"
  input: "#7a847c"
  destructive: "#a8261d"
  forest-panel:
    canvas: "#233d32"
    fg: "#f4f1e9"
    dim: "#c8d2c5"
    accent: "#f4f1e9"
    on-accent: "#233d32"
typography:
  display: { fontFamily: "Cormorant Garamond", weight: 500, letterSpacing: "-0.012em", color: heading }
  text: { fontFamily: "Manrope", body: "16-18px, leading 1.6-1.7", measure: "46-62ch" }
radius: 0
---

# Design system (derived from the shipped code, 5 Dec 2026)

Source of truth for tokens: `app/globals.css` (`:root` and `.theme-forest`), with fonts in `lib/fonts.ts`. Direction contract: `.impeccable/surfaces/app-site-page-tsx.md`. Client brief and mockups: `docs/brief/`.

## Colour

- **Ivory canvas** with **charcoal** text (11.9:1).
- **Forest** for headings, primary buttons and the forest panels (10.4:1).
- **Pale sage surface** for bands: trust strip, process, options, footer.
- **Secondary text** in #4f5c53 (5.7:1 or better on every ground).
- **The brief's sage (#788878)** is only 3.3:1, so it's used for large numerals and decoration only, never body text.
- **Forest panels** (`.theme-forest`) re-map the same tokens, so every component works on both grounds. Used for the homepage hero panel and the closing call-to-action band.
- One action colour: forest on ivory, ivory on forest.

## Type

- **Cormorant Garamond 500:** all headings and large statements, plus town names and benefit titles.
  - Use lining figures (`lining-nums`) for numerals; the default figures are old-style.
  - Set sizes about 15% larger than a sans would need, because the serif's letters are small.
- **Manrope:** body, navigation, buttons, forms and small labels (step names in semibold).
- Short uppercase section labels (`components/kit/eyebrow.tsx`) above headings, as the client's homepage reference (7 Dec 2026) shows.

## Shape and space

- Square corners everywhere (`--radius: 0`), except the numbered process circles from the client's homepage reference. Hairline rules (`border-line`) separate groups rather than cards.
- Content max-width 1440px with 16px gutters on mobile and 32px from md.
- Sections use 96 to 128px vertical padding (py-24 / md:py-32).

## Layout patterns

- **Split hero:** forest panel beside a photo, on the homepage and on inner pages (`PageHero`).
- **Our expertise:** three equal photo cards (Landscape Design & Build, Outdoor Kitchens & Living, Hardscaping), then "Explore all services".
- **Five-step process:** numbered circles joined by a line (Discover, Design, Plan, Build, Enjoy).
- **Header/footer logo:** provisional typographic wordmark (`components/site/wordmark.tsx`) until the client supplies the approved logo.
- **Footer:** deep forest (`.theme-forest` with `bg-surface`).
- **Service template** (`components/page/service-sections.tsx`): benefits, then options and scope (sage band), then process, FAQ, related services and towns, then the forest call-to-action band.
- **FAQ:** native `<details>` with smooth height, plus FAQPage JSON-LD.

## Motion (restrained, per the brief)

- One authored moment: the hero headline rises line by line on load (desktop only).
- Everything else: short fades as content enters, a slight zoom-out on photos, the `.draw` link underline, and a 0.98 press scale on buttons.
- No pins, horizontal scroll, marquees, scrubbed text, parallax or magnetic effects.
- All motion runs only under `prefers-reduced-motion: no-preference`. Content is visible without JS.

## Imagery

- Large, real photography.
- Stock photos are marked `placeholder: true` and are never presented as Anchor projects.
- Never use the Skyline photos from the brief's mockups.
