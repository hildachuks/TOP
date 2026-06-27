# Perspective.co — Competitive Analysis & How Prism Improves On It

> Research compiled from Perspective's public site, pricing page, and third-party
> reviews (G2, Capterra, Trustpilot, TMB, Markinblog) as of 2026. Prism (this repo)
> is a working prototype built to demonstrate an improved take on the category.

---

## 1. What Perspective.co Is

Perspective positions itself as the **"#1 Mobile Funnel Builder."** It is a SaaS
tool for building **interactive, mobile-first lead-generation funnels** — the kind
of multi-step quiz/form experiences that brands run against paid social traffic
(Instagram, TikTok, Facebook), where the overwhelming majority of clicks come from
a phone.

**Core idea:** instead of sending paid traffic to a static landing page, you send
it to a fast, swipeable, app-like funnel that asks a few engaging questions and
captures a qualified lead at the end.

### Target audience
- Performance marketers and media buyers running mobile/social ad traffic
- Agencies building funnels on behalf of clients
- Coaches, fitness/health brands, real estate, recruiting, e-commerce lead-gen

---

## 2. Perspective's Offering — Features

| Area | What they offer |
|------|-----------------|
| **Funnel builder** | Drag-and-drop, mobile-first editor; interactive elements; progressive forms that reveal fields as the user scrolls |
| **AI funnel builder** | Analyzes your business type and suggests layouts, copy, and interactive elements optimized for mobile |
| **Templates** | 29 premium funnel templates, 70+ section templates |
| **Assets** | 180,000+ stock graphics and icons |
| **CRM** | Built-in contact/lead management |
| **Analytics** | Funnel performance tracking |
| **Integrations** | ~13 third-party tools — Mailchimp, ActiveCampaign, HubSpot, Pipedrive, KlickTipp, Google Analytics/Tag Manager, Google Sheets, LinkedIn, TikTok, Zapier, webhooks |
| **A/B testing** | Available on higher tiers |
| **Email** | Basic built-in email; automation gated to higher-priced plans |
| **Whitelabel** | Add-on / higher tiers, for agencies |
| **Support** | Live support across plans |

### Benefits (why customers like it)
- Genuinely mobile-optimized output: fast-loading, clean, app-like funnels
- Very easy to use; non-technical marketers ship high-converting funnels quickly
- Strong ratings: **G2 4.9**, **OMR 4.8**
- Interactive progressive forms keep engagement high vs. one long form

### Pricing (2026)
| Plan | Monthly | Annual | Notes |
|------|---------|--------|-------|
| Base | €59 | €47 | Solo, 1–2 funnels |
| Grow | €184 | €147 | + AI features, 3 seats |
| Expand | €369 | €297 | + more funnels, whitelabel |
| Scale | Custom | — | High volume / agencies |

- **14-day trial**, no permanent free plan
- Annual = ~20% off (2 months free)
- **Add-ons** (e.g. Whitelabel) ≈ €67–84/mo each
- **Contact overage**: €0.25 per extra active contact over plan limit

---

## 3. Documented Gaps & Weaknesses

These come directly from user reviews (G2 pros/cons, Capterra, Trustpilot) and
pricing analysis:

1. **Expensive — especially for a single funnel.** Entry is €59/mo and the
   features marketers actually want sit two tiers up.
2. **No permanent free plan.** Only a 14-day trial; high commitment to evaluate.
3. **Email/automation is basic and gated.** Automation is only on higher-priced
   plans; built-in email is limited.
4. **A/B testing gated** to higher tiers.
5. **Limited integrations (~13).** A closed list rather than an open platform.
6. **"Missing features" / lack of diversity** in functionality — a recurring
   review complaint about block/element variety.
7. **Per-contact overage fees** (€0.25/contact) make costs unpredictable at scale.
8. **Pricey add-ons** stack on top (whitelabel, etc.).
9. **Closed / SaaS-only** — no self-hosting, no data ownership.

---

## 4. How Prism Improves On It

Prism keeps the part marketers love — fast, mobile-first interactive funnels —
and closes the gaps above. Each improvement below is **implemented in this repo**.

| # | Perspective gap | Prism's improvement | Status in this prototype |
|---|-----------------|---------------------|--------------------------|
| 1 | Expensive, no free tier | Real **Free tier** (1 funnel, unlimited leads, AI, automation) | Marketing + product are ungated |
| 2 | Email automation gated to top tier | **Built-in automation on every plan** — email + wait + webhook sequences that fire on conversion | `lib/automation.js`, Automations tab |
| 3 | A/B testing gated | A/B testing as a core concept (positioned for all paid tiers) | Documented; theme/variant scaffolding in place |
| 4 | Limited branching | **Conditional branching** — route each answer to a different step | Per-option "branch to step" in the builder |
| 5 | ~13 closed integrations | **Open REST API + unlimited webhooks** | `/api/funnels/:id/leads`, `/api/funnels/:id/analytics`, webhook actions |
| 6 | "Missing features" / block variety | Rich block library: heading, text, image, **choice/quiz, rating, form, testimonial, button** | `components/blockDefs.js` |
| 7 | Per-contact overage fees | **No overage fees** — flat pricing | Pricing section |
| 8 | AI suggestions only | **One-click AI funnel generation** from a business description + goal | `lib/ai.js`, `/api/generate` |
| 9 | Closed SaaS | **Open, self-hostable codebase** | Entire repo |

### Where Prism is at parity (deliberately)
- Mobile-first interactive funnel rendering (phone-framed, progress bar, swipe-style steps)
- Drag-style builder with live preview
- Built-in CRM (leads + captured quiz answers, CSV export)
- Step-by-step analytics with drop-off rates
- Templates (seeded demo funnels; generator acts as an infinite template source)

### What a production version would add next
- Real email delivery (provider integration) + scheduled job runner for waits
- True multi-variant A/B test with statistical significance
- Team seats, auth, workspaces, billing
- Asset library + media uploads
- Postgres/Prisma in place of the JSON file store

---

## 5. Summary

Perspective is an excellent, polished mobile funnel builder with a real
weakness: **its best features (automation, A/B testing, more funnels) are gated
behind €147–€297/mo tiers, integrations are a closed list of ~13, and pricing
carries per-contact overages with no free entry point.**

**Prism's thesis:** the funnel-building experience marketers love, with
automation, branching, an open API, and a genuine free tier — without the walls.
