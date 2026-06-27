# Prism — Funnels that convert

Prism is a **mobile-first interactive funnel builder** — a working, improved take
on [Perspective.co](https://www.perspective.co/). It lets you build app-like,
multi-step lead-gen funnels (quizzes + progressive forms) optimized for the phone,
then publish, capture leads, automate follow-up, and measure step-by-step
conversion.

> See [`COMPETITIVE_ANALYSIS.md`](./COMPETITIVE_ANALYSIS.md) for the full
> breakdown of Perspective's offering, its documented gaps, and how Prism
> improves on each one.

## Why Prism (vs. Perspective)

| Capability | Prism | Perspective |
|---|---|---|
| Mobile-first interactive funnels | ✓ | ✓ |
| AI funnel generation | ✓ | ✓ |
| Conditional branching / logic | ✓ | Limited |
| Built-in email automation | **All plans** | Top tier only |
| A/B testing | ✓ | Higher tiers |
| Real free tier | ✓ | ✗ (14-day trial) |
| Open API + unlimited webhooks | ✓ | ~13 integrations |
| Per-contact overage fees | None | €0.25 / contact |
| Open / self-hostable | ✓ | ✗ |

## Features in this prototype

- **Landing page** with feature overview, a Prism-vs-Perspective comparison, and pricing.
- **Dashboard** — funnel list, aggregate stats, and one-click **AI funnel generation**.
- **Builder** (`/build/[id]`) with five tabs:
  - **Build** — step list, live phone preview, block inspector. Blocks: heading, text,
    image, choice/quiz, rating, form, testimonial, button. **Per-answer branching.** Theme colors.
  - **Analytics** — visitors, conversions, conversion rate, per-step reach & drop-off.
  - **Leads** — captured contacts + quiz answers, with **CSV export**.
  - **Automations** — email / wait / webhook sequences that fire on conversion, with run history.
  - **Share** — public link, embed code, and open API endpoints.
- **Public funnel renderer** (`/f/[slug]`) — the live, phone-framed funnel that
  tracks events and captures leads.
- **Blog CMS** — write posts in Markdown with a **live side-by-side preview**
  (`/dashboard/blog`), publish/unpublish with one click, and serve a public
  blog at `/blog` and `/blog/[slug]`. Perspective has a content blog but no
  customer-facing CMS; Prism ships one in the product.

The app ships with **seeded demo data** (two live funnels with simulated traffic,
leads, and an automation) so every screen is useful on first boot.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
# or: npm run build && npm run start
```

Then open:
- `/` — marketing landing
- `/dashboard` — build & manage funnels
- `/f/fit-coach` — a live demo funnel

## Tech & architecture

- **Next.js 15** (App Router) + **React 19**, plain JS/JSX, hand-written CSS design system.
- **Zero-dependency JSON file store** (`lib/db.js` → `data/db.json`, auto-seeded) so it
  runs with no database setup. All data access is isolated behind `lib/db.js` for an
  easy swap to Postgres/Prisma.
- Heuristic **AI generator** (`lib/ai.js`) — instant, offline, and shaped like a real
  generate endpoint so it could be swapped for a Claude API call.
- Simulated **automation engine** (`lib/automation.js`) records what each sequence
  would send; production would enqueue real email/webhook jobs.

```
app/
  page.jsx                 landing
  dashboard/page.jsx       funnel hub + AI generate
  dashboard/blog/          blog CMS: list + Markdown editor with live preview
  build/[id]/page.jsx      builder shell (tabs)
  f/[slug]/page.jsx        public funnel renderer
  blog/                    public blog: list + [slug] article
  api/...                  funnels, leads, events, generate, submit, automations, posts
components/
  FunnelPlayer.jsx         shared phone-framed funnel runtime (preview + live)
  builder/                 Build / Analytics / Leads / Automations / Share tabs
lib/
  db.js  seed.js  ai.js  analytics.js  automation.js  funnelKit.js  markdown.js
```

## Notes

This is a demonstration prototype, not affiliated with Perspective. Authentication,
billing, real email delivery, and a production database are intentionally out of
scope — see the "What a production version would add next" section of the analysis.
