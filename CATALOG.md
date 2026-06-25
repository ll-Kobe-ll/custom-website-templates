# Template Catalog — 9 Industry Categories

Each template covers a **whole industry category**, not just one niche. A trades template works for a roofer, plumber, electrician, HVAC tech, or general contractor — just swap the config. Every template ships with a complete multi-page site (Home, Services, About, Contact, Blog, Privacy, Terms, 404), SEO, analytics, contact form, and blog — all driven from one config file.

---

## How to pick the right template for a client

| Template folder | Category | Best for | Schema type | Layout DNA |
|---|---|---|---|---|
| `general-contractor` | **Trades / Home Services** | Contractors, roofers, plumbers, HVAC, electricians, painters, landscapers | `GeneralContractor` | Split hero (text + image), forest green + brass, serif headings, alternating service rows |
| `restaurant` | **Food / Hospitality** | Restaurants, cafes, bars, bakeries, caterers, food trucks | `Restaurant` | Centered editorial hero, warm amber/cream, serif menu layout, dashed-border items |
| `hair-salon` | **Beauty / Personal Care** | Salons, spas, barbers, nail studios, estheticians, med spas | `HairSalon` | Minimal boutique split hero, plum + rose, high-fashion serif, price-list services |
| `dental-practice` | **Health / Medical** | Dentists, chiropractors, optometrists, physical therapists, veterinarians | `Dentist` | Soft rounded split hero, teal + sky pastels, gradient blurs, pill-shaped cards |
| `hardware-store` | **Retail / Catalog Store** | Hardware stores, garden centers, pet stores, boutiques, specialty retail | `HardwareStore` | Red top bar, contained banner hero, bold Oswald uppercase, department grid, checklist process |
| `machine-shop` | **B2B / Industrial** | Machine shops, fabricators, distributors, wholesalers, manufacturing | `LocalBusiness` | Industrial spec-sheet, grid patterns, monospace type, sharp edges (0 radius) |
| `fitness-studio` | **Fitness / Wellness** | Gyms, yoga studios, CrossFit boxes, pilates, martial arts, personal trainers | `HealthClub` | Centered full-bleed hero, near-black + electric lime, bold energy, urgency CTAs |
| `real-estate` | **Real Estate / Property** | Agents, brokerages, property managers, mortgage brokers | `RealEstateAgent` | Gallery-led hero, navy + gold, serif display, property showcase, gallery carousel |
| `professional-services` | **Professional Services** | Law firms, accountants, consultants, financial advisors, insurance agents | `LegalService` | Split hero, charcoal/navy + muted gold, vertical timeline, trust-first layout |

---

## What every template includes

All 9 templates share the same feature set via the shared `@sites/kit` package:

- **Multi-page site** — Home, Services, About, Contact, Blog (Markdown), Privacy, Terms, 404
- **Config-driven** — one `config.ts` file controls all content, contact info, services, hours, SEO, schema
- **SEO out of the box** — meta tags, Open Graph, JSON-LD structured data, auto sitemap, dynamic robots.txt
- **Google Analytics ready** — paste a GA4 measurement ID and it fires (also supports Plausible and Umami)
- **Contact form** — Web3Forms (free) + optional Cloudflare Turnstile spam protection
- **Booking-ready** — optional Cal.com or Calendly integration (one config line)
- **Blog engine** — Markdown posts with Tailwind Typography prose styling
- **Legal pages** — auto-generated Privacy Policy and Terms of Service from config
- **Security headers** — `_headers` file for Cloudflare Pages / Netlify
- **Scroll animations** — hero entrance cascade, directional scroll-reveal, staggered cards, count-up stats, parallax (all respect `prefers-reduced-motion`)
- **Mobile-first** — responsive, floating call button on mobile, hamburger nav
- **Accessible** — semantic HTML, skip links, focus rings, ARIA labels

---

## Quick reference: what a buyer edits

| What | File | How long |
|---|---|---|
| All text content | `src/lib/config.ts` | 15–30 min |
| Brand colors + fonts | `src/styles/global.css` | 2 min |
| Images | `public/` folder | 10–20 min |
| Domain URL | `config.ts` `url:` + `astro.config.mjs` `site:` | 1 min |
| Contact form | Paste Web3Forms key in `config.ts` | 2 min |
| Analytics | Set `provider: "ga4"` + paste GA4 ID in `config.ts` | 1 min |

Total setup time with content ready: **30–60 minutes** to a live, deployed site.

---

## Tech stack (for developers)

- **Astro 5** — static site generation
- **Tailwind CSS v4** — CSS-variable theming
- **TypeScript** — typed config contract (`SiteConfig`)
- **npm workspaces monorepo** — shared kit + independent site builds
- **React islands** — contact form, gallery carousel (hydrated on demand)

Each site builds to a static `dist/` folder deployable anywhere: Cloudflare Pages, Netlify, Vercel, or any static host.

---

## Included tools

Every template purchase includes these docs to speed up client work:

- **[`CLIENT-INTAKE.md`](CLIENT-INTAKE.md)** — ready-to-send questionnaire that collects exactly what you need from a client (maps 1:1 to config.ts)
- **[`AI-SETUP-PROMPT.md`](AI-SETUP-PROMPT.md)** — copy-paste AI prompt that generates a complete config.ts from client details in 30 seconds
- **[`DEPLOY-GUIDE.md`](DEPLOY-GUIDE.md)** — step-by-step deploy to Cloudflare Pages or Netlify with custom domains and post-launch checklist
- **[`RESELLER-GUIDE.md`](RESELLER-GUIDE.md)** — full walkthrough from config to deploy, pricing guidance, and feature setup
- **2 sample blog posts per template** — SEO-optimized, niche-relevant content ready to publish on day one
- **Sub-niche presets** — alternate configs for related industries (e.g. trades template includes plumber, electrician, roofer presets)
