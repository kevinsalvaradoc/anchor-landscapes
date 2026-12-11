# Launch plan: what remains

Status on 1 Dec 2026: design and build are done and tested locally (all pages, the consultation form, Payload CMS, SEO, tracking code). The design preview is at https://anchor-landscapes.vercel.app and has been sent to Kevin for review.

What remains is setup, content and launch. The Vercel CLI is logged in to Kevin's account (`kevinsalvaradoc`, team "Alvarado Web Operations"), and the `anchor-landscapes` project already exists there.

Owner: **Us** = we can do it now. **Kevin** = we need something from him first.

---

## Phase 1: Connect the services (Us, can start now)

| # | Task | Done when |
|---|---|---|
| 1.1 | Link the local repo to the Vercel project `anchor-landscapes` (`vercel link`) and set the build command to `bun run vercel-build` | `vercel pull` works |
| 1.2 | Create a Neon Postgres database (Vercel Storage → Neon) for production, plus a separate branch for previews | `DATABASE_URL` is set in Vercel |
| 1.3 | Create the Vercel Blob store | `BLOB_READ_WRITE_TOKEN` is set |
| 1.4 | Set `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL=https://anchorlandscapes.com` (Production and Preview), and a temporary `ADMIN_EMAIL`/`ADMIN_PASSWORD` (ours) | Env vars are listed in `vercel env ls` |
| 1.5 | Resend: add and verify the anchorlandscapes.com sending domain (DNS records), set `RESEND_API_KEY`, `LEAD_FROM_EMAIL` and `LEAD_TO_EMAIL=support@anchorlandscapes.com` | Domain shows "verified" in Resend |
| 1.6 | Cloudflare Turnstile: create a widget for anchorlandscapes.com and the Vercel preview domain, then set both keys | Widget renders on the form |
| 1.7 | Deploy to production on the vercel.app URL: migrations run, admin created, `bun run content:seed` loads the content | /admin login works and the pages come from the CMS |
| 1.8 | End-to-end test on the deployed site: submit the form with photos, check the lead in /admin, the team email at support@ and the customer confirmation; edit a page in /admin and see it update | All four confirmed |

## Phase 2: Content (Us + Kevin)

| # | Task | Owner | Notes |
|---|---|---|---|
| 2.1 | ~~Write unique 300+ word copy for each of the 10 town pages and load it into the CMS~~ **Done 3 Dec** (`lib/content/town-copy.ts`, 301 to 319 words each, plus 2 to 3 town questions with FAQ schema) | Us | Kevin to check the local facts |
| 2.2 | Kevin's wording: homepage headline, intro, process, About, bios | Kevin | Load it through /admin |
| 2.3 | Real project photos: upload them, create the Projects entries (with before/after), and replace the Unsplash placeholders | Kevin → Us | The Projects and before/after sections switch on automatically |
| 2.4 | Real testimonials (marked verified), if he has any | Kevin → Us | The section switches on automatically |
| 2.5 | Confirm the 10 towns, the budget ranges, Veteran-Owned and commercial | Kevin | Update `lib/content` and the CMS |
| 2.6 | Review the privacy policy | Kevin | Draft text is in `app/(site)/privacy-policy` |

## Phase 3: Tracking (Kevin access → Us)

| # | Task | Done when |
|---|---|---|
| 3.1 | GA4 property: set `NEXT_PUBLIC_GA_ID` | Real-time view shows visits |
| 3.2 | Search Console: set `GOOGLE_SITE_VERIFICATION` and verify the domain | Property verified |
| 3.3 | Google Ads: set `NEXT_PUBLIC_GOOGLE_ADS_ID` and create the lead and phone conversion labels | Test conversions recorded |

## Phase 4: Launch (Kevin DNS access → Us)

| # | Task | Done when |
|---|---|---|
| 4.1 | Before the switch: export the list of indexed URLs from the old site / Search Console and add any missing redirects in `next.config.ts` | Every old URL resolves |
| 4.2 | Add anchorlandscapes.com and www to the Vercel project, then update DNS at Hostinger. **Keep the MX/email records** | SSL is active and the site loads on the domain |
| 4.3 | Change `ADMIN_EMAIL` to Kevin's address and invite him; remove our temporary admin | Kevin can log in |
| 4.4 | Submit `sitemap.xml` in Search Console and request indexing of the homepage | Sitemap accepted |
| 4.5 | Final QA on the live domain: Lighthouse on a real phone, form test, admin test, redirects test, robots.txt allows indexing | All pass |

## Phase 5: Handover

| # | Task |
|---|---|
| 5.1 | Short guide or video: editing pages, adding a project with before/after, adding a town, reading and exporting leads |
| 5.2 | Confirm the accounts are under Anchor's ownership: Vercel project, Neon, Blob, Resend, Turnstile, GitHub repo |
| 5.3 | Start the 30-day support window |

## Optional (ask Kevin)

- Jobber integration (send leads to Jobber as well).
- A global rate limit with Upstash or Vercel KV (the current limiter is per server instance).

---

## Order of work

1. **Now:** Phase 1 (connect services, deploy, test), then 2.1 (town copy).
2. **When Kevin replies:** 2.2 to 2.6 and Phase 3.
3. **When we have DNS access and his approval:** Phase 4, then Phase 5.

## What to ask Kevin for (one message)

1. Design approval or feedback
2. Project photos
3. His wording (homepage, About, process, bios)
4. Confirmation of the towns, budget ranges, Veteran-Owned and commercial
5. OK to use Payload instead of Sanity
6. Access to Google Analytics, Search Console and Google Ads
7. DNS access (Hostinger) for anchorlandscapes.com
8. His email for the admin login
9. Leads into Jobber: yes or no
