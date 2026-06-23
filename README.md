# Automated Blueprints — Local-Business Website System

A production-ready **website system** for local businesses: one shared component kit powering a catalog of **9 distinct, multi-page niche templates**. Every site is driven by a single config file — fill it in, swap the images, deploy. Built with **Astro + Tailwind CSS v4 + TypeScript** in an **npm-workspaces monorepo**.

> Not a pile of one-off templates — a maintainable system. Fix or improve the shared kit once, and every site inherits it.

---

## ✨ Highlights

- **Config-first** — each site's entire content (copy, services, hours, SEO, etc.) lives in one typed `config.ts`. No hunting through markup.
- **Shared kit** (`packages/kit`) — SEO head, analytics, blog engine, legal pages, contact form, layout, and motion are built once and reused everywhere.
- **9 distinct designs** — each niche has its own typography, color system, and layout, not a recolored clone.
- **Multi-page + SEO out of the box** — Home, Services, About, Contact, Blog, Privacy, Terms, 404, auto sitemap, JSON-LD structured data, Open Graph, and security headers.
- **Fast & accessible** — static output, scroll-reveal motion that respects `prefers-reduced-motion`, semantic HTML, skip links.
- **Buyer-friendly** — every site ships with an in-depth setup `README` so a non-developer can launch it.

---

## 📦 The catalog (`sites/`)

| Template | Niche | Design language |
|---|---|---|
| `general-contractor` | Remodeling / construction | Clean, bold, video hero |
| `roofing` | Roofing contractor | Slate + orange, condensed display |
| `restaurant` | Restaurant / bar | Warm editorial, serif, menu layout |
| `hair-salon` | Salon / stylist | Minimal boutique, high-fashion serif |
| `machine-shop` | CNC / machining | Industrial spec-sheet, mono type |
| `pool-cleaning` | Pool service | Bright, animated, gallery |
| `plumbing-supply` | Industrial PVF supplier | B2B, deep inventory + product pages |
| `dental-practice` | Dental office | Soft, rounded, friendly pastels |
| `hardware-store` | Retail hardware | Sturdy, red/Oswald, department layout |

---

## 🏗️ Architecture

```
.
├── packages/
│   └── kit/                # @sites/kit — shared building blocks
│       └── src/
│           ├── SiteConfig.ts       # the typed contract every site fills in
│           ├── layouts/BaseLayout  # html shell + SEO + analytics + motion
│           ├── components/         # Seo, Analytics, ContactForm, BookingButton, NotFound
│           ├── blog/               # blog index + post layouts
│           ├── legal/              # auto-generated Privacy / Terms
│           └── styles/tokens.css   # Tailwind theme wiring + motion
└── sites/
    └── <niche>/            # a thin site: config + bespoke sections, imports the kit
        ├── src/lib/config.ts       # ← the only file you edit per client
        ├── src/pages/              # home, services, about, contact, blog, legal, 404
        ├── src/styles/global.css   # brand colors + fonts
        └── public/                 # images + favicon
```

Each site is independently buildable but shares the kit through the workspace, so cross-cutting features (SEO, blog, analytics, motion) are implemented **once**.

---

## 🛠️ Tech stack

- **[Astro 5](https://astro.build)** — static site generation, islands, content collections
- **Tailwind CSS v4** — CSS-variable theming so each site recolors from a few tokens
- **TypeScript** — a shared `SiteConfig` type keeps every site's data valid
- **npm workspaces** — monorepo with a shared package
- `@astrojs/sitemap`, `@astrojs/react`, `@tailwindcss/typography`
- Web3Forms (contact), Cloudflare Turnstile (spam), Plausible/Umami/GA4 (analytics), Cal.com/Calendly (booking) — all config-driven and optional

---

## 🚀 Getting started

```bash
npm install                      # install the workspace (from the repo root)
npm run dev -w sites/restaurant  # preview one site
npm run build -w sites/restaurant
```

Each site also has its own `README.md` with a full, non-technical setup guide (edit the config, swap images, paste keys, deploy).

---

## 📈 What each site includes

✅ Responsive multi-page layout · ✅ SEO meta + Open Graph · ✅ JSON-LD structured data · ✅ Auto sitemap + robots · ✅ Markdown blog · ✅ Contact form · ✅ Analytics-ready · ✅ Booking-ready · ✅ Privacy/Terms/404 · ✅ Security headers · ✅ Scroll-reveal motion

---

Built and maintained by **Automated Blueprints**.
