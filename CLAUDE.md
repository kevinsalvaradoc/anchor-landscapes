@AGENTS.md

# Required skills for all UI/UX work in this repo

Whenever you design, build, change, review or polish any UI in this repo, load and follow ALL of these skills before writing code:

- `/ui-ux-pro-max` (synced skill; run its `scripts/search.py` with `--domain` / `--stack nextjs` / `--stack shadcn` for the concern at hand)
- `/impeccable` (run `scripts/impeccable context` once per session; PRODUCT.md, DESIGN.md and `.impeccable/surfaces/*.md` are its authority; read `reference/craft-floor.md` before any UI edit)
- `/design-taste-frontend` (anti-slop rules and the pre-flight check)
- `/emil-design-eng` (interaction and motion polish)

Where the skills conflict, the client contract (`~/Downloads/Anchor_Landscapes_Website_Deliverables.docx`), PRODUCT.md, the surface direction contracts and DESIGN.md win, then impeccable, then the others.

# Project

- Plan: `docs/PLAN.md`. Reference screenshots: `docs/reference/` (Skyline, the current Anchor site).
- Visual direction: **light, calm, premium** (client brief of 5 Dec 2026 and homepage reference of 7 Dec 2026 `docs/brief/homepage-reference-2026-12-07.pdf`, which is the primary visual reference). Warm ivory canvas, charcoal text, forest green for headings and the one action colour, sage as a quiet secondary tone; Cormorant Garamond headings + Manrope text (`lib/fonts.ts`); forest panels via `.theme-forest`; square corners everywhere, hairline rules. Plan: `docs/REDESIGN-PLAN.md`. Contract: `.impeccable/surfaces/app-site-page-tsx.md`. It must not look like a Skyline clone, and never reuse the Skyline photos in the brief's mockups.

# Rules

- Package manager is **bun** (`bun add`, `bun run build`). Never npm/yarn/pnpm.
- Next.js 16 App Router: read `node_modules/next/dist/docs/` before using an API you are unsure of.
- Every public page is prerendered (Cache Components), with its full text in the HTML source.
- Content is edited in **Payload CMS** at `/admin` (`payload.config.ts`, `payload/`). Pages read it only through `lib/cms.ts` (`"use cache"` + tag `cms`; Payload hooks revalidate the tag on save). Without a database, or while a collection is empty, `lib/cms.ts` returns the typed defaults in `lib/content/`. Never hard-code client-editable copy inside components.
- Changing a content shape means changing: the Payload fields, the mapper in `lib/cms.ts`, the defaults in `lib/content/`, `scripts/seed-content.ts`, then `bun run generate` and a migration (`bun run migrate:create <name>`, committed). Production runs committed migrations (`scripts/vercel-build.sh`); dev auto-pushes the schema.
- Local database: `docker compose up -d` (Postgres on :54330), `DATABASE_URI`/`PAYLOAD_SECRET` in `.env.local`, then `bun run content:seed`.
- The Payload admin route (`app/(payload)`) renders per request; its RootLayout supplies the Suspense boundary Cache Components needs. Never read request data in `app/(payload)/layout.tsx`.
- shadcn uses Base UI (`components.json`, style base-sera). Icons: **Phosphor only** (`@phosphor-icons/react`); no lucide, no hand-rolled SVG icons.
- Motion is **restrained** (client brief): one authored moment per page (the hero headline rising line by line, `SplitReveal on="load"`), quiet fades (`Fade`, `SplitReveal` on scroll, `ImageReveal`, `PopGroup`), the `.draw` underline and button press. No pins, horizontal scroll, marquees, scrubbed text, parallax or magnetic effects. GSAP on Lenis, one clock (`components/motion/motion-root.tsx`); each effect runs only under `prefers-reduced-motion: no-preference` and cleans up. Start states are CSS under `html.js` (set before first paint), so nothing flashes and content is visible without JS. Pins use `pinType: "transform"` (no layout shift). Animate transform/opacity only. Never `window.addEventListener('scroll')`.
- No em-dashes or en-dashes in visible copy. Section eyebrow labels (`components/kit/eyebrow.tsx`) are used because the client's homepage reference of 7 Dec 2026 asks for them; keep them short.
- Positioning (final revisions, 10 Dec 2026): "One Vision. One Team. From Design to Completion." Anchor is the single design-build company for the homeowner's whole agreed project; "our team manages your project from design to completion". Do not foreground subcontracting or trade coordination in marketing, and never claim exclusively in-house crews. Plan: `docs/REVISION-PLAN-2026-12-10.md`; client copy: `docs/brief/2026-12-10/`.
- Compliance (PRODUCT.md): no invented reviews, counts, years, awards, licences or insurance claims. Never claim Veteran-Owned (Kevin, 10 Dec). The owner may be named only as "Kevin A., Founder & General Manager". No commercial landscaping claims. Global CTA: "Request a Consultation".
- Stock photos are marked `placeholder: true` and never shown as an Anchor project. Testimonials, projects, before/after and stats are data-gated and render only when real data exists.
- Leads are saved before any email is sent. Lead recipient: support@anchorlandscapes.com.
- Snow & Ice is a link to https://alvaradosnowremoval.com, never a page.
