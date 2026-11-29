# Anchor Landscapes website

Marketing and lead site for Anchor Landscapes (landscape design and build, Chicago's North Shore).

- **Next.js 16** (App Router, Cache Components), React 19, Tailwind v4, shadcn on Base UI
- **Payload CMS 3** at `/admin` (Postgres: Neon in production, Docker locally; photos in Vercel Blob)
- **Motion**: GSAP (ScrollTrigger, SplitText) on Lenis, `components/motion/`
- **Leads**: consultation form → Payload `leads` collection → Resend emails

Package manager: **bun**. Project rules for contributors and AI agents: `CLAUDE.md`. Product facts: `PRODUCT.md`. Build plan: `docs/PLAN.md`.

## Local setup

```bash
bun install
cp .env.example .env.local        # fill PAYLOAD_SECRET (openssl rand -hex 32)
docker compose up -d              # Postgres on :54330
bun run content:seed              # load services, towns and home page into the CMS
bun dev                           # http://localhost:3000, admin at /admin
```

Without `DATABASE_URI` the site still runs, from the defaults in `lib/content/`.

## Content changes (developers)

Changing a content shape means updating the Payload fields (`payload/`), the mapper in `lib/cms.ts`, the defaults in `lib/content/` and `scripts/seed-content.ts`, then:

```bash
bun run generate                  # Payload types + admin import map
bun run migrate:create <name>     # commit the migration
```

## Deploying (Vercel)

The build command is `bun run vercel-build` (`scripts/vercel-build.sh`): on production it runs the committed migrations and creates the first admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD` if none exists, then builds.

Before launch:

1. Set every variable in `.env.example` on Vercel (Production and Preview). `NEXT_PUBLIC_SITE_URL` must be the real domain in both.
2. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before the first production deploy, so nobody else can claim `/admin`.
3. Point DNS for anchorlandscapes.com at Vercel (keep the existing MX/email records).
4. Submit `https://anchorlandscapes.com/sitemap.xml` in Search Console and check the old WordPress redirects (`next.config.ts`).
5. Replace placeholder copy and the Unsplash placeholder photos (`public/images/placeholder/SOURCES.md`) with Kevin's wording and real project photos.

## Checks

```bash
bun run lint
bunx tsc --noEmit
bun run build && bunx next start   # production build locally
```
