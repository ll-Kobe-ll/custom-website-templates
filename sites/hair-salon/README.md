# 📘 Your Website — Complete Setup Guide

A fast, modern, multi-page website you control from **one file**. This guide walks you through **exactly** what to change and where. No coding experience needed — if you can edit text and drag a file, you can run this site.

> **The one rule that prevents 99% of problems:** you only ever edit the text **between the quotation marks** `"like this"`. Never delete commas `,`, curly braces `{ }`, square brackets `[ ]`, or quote marks `"`. Those hold the file together.

---

## 📑 Contents
1. [What you have](#1-what-you-have)
2. [Get it running (2 minutes)](#2-get-it-running)
3. [The 10‑minute go‑live checklist](#3-the-10-minute-go-live-checklist)
4. [Edit your content — `config.ts`, section by section](#4-edit-your-content)
5. [Images — names, alt text & SEO (important)](#5-images--names-alt-text--seo)
6. [Colors & fonts](#6-colors--fonts)
7. [Every page, and what controls it](#7-every-page-and-what-controls-it)
8. [Optional features (form, booking, analytics, reviews, map)](#8-optional-features)
9. [The blog](#9-the-blog)
10. [SEO checklist](#10-seo-checklist)
11. [Going live (free hosting)](#11-going-live)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. What you have

A complete website with these pages, all built automatically from your content:

| Page | URL | What it's for |
|---|---|---|
| Home | `/` | Hero, services, about, reviews, FAQ, contact |
| Services | `/services` | Full list of what you offer *(nav label may say Menu / Products / Departments)* |
| About | `/about` | Your story + process |
| Contact | `/contact` | Contact form + hours + details |
| Blog | `/blog` | Articles (great for SEO) |
| Privacy / Terms | `/privacy`, `/terms` | Legal pages (auto-generated) |
| 404 | any bad link | Friendly "page not found" |

You also get automatic **SEO tags**, a **sitemap**, a **robots.txt**, and **security headers** — nothing to set up.

**The 3 things you'll touch:**
- `src/lib/config.ts` → all your text, contact info, services, etc. *(95% of your edits)*
- `src/styles/global.css` → your brand colors + fonts *(3 lines)*
- `public/` → your images

---

## 2. Get it running

1. Open this folder in a terminal and install (one time):
   ```
   npm install
   ```
   *(You'll see some "deprecated" warnings — ignore them, that's normal.)*
2. Start the live preview:
   ```
   npm run dev
   ```
   Open the link it shows (usually **http://localhost:4321**). Keep it running — every time you save a file, the site updates instantly in your browser.

---

## 3. The 10-minute go-live checklist

Do these and you have a real, working site:

- [ ] Replace business **name, phone, email, address, hours** in `config.ts`
- [ ] Rewrite the **hero headline** and **services**
- [ ] Set your **domain** (`url:` in `config.ts` **and** `site:` in `astro.config.mjs`)
- [ ] Swap the **images** in `public/` (with good names — see §5)
- [ ] Paste your **contact-form key** (free, see §8)
- [ ] Run `npm run build` and **deploy** (see §11)

Everything else is optional polish.

---

## 4. Edit your content

Open **`src/lib/config.ts`**. It's split into labeled sections — work top to bottom. Here's every section and where it appears on the site:

### Business identity
```ts
name: "Ironwood Builders",                 // appears in the header, footer, page titles
legalName: "Ironwood Builders LLC",        // legal pages + copyright
tagline: "Remodels & additions done right, on time",
description: "Licensed general contractor…", // ← your Google search description. Make it good!
url: "https://example.com",                // ← YOUR domain. Also update astro.config.mjs.
```

### Contact
```ts
phone: "(555) 410-2280",                   // shown in header/footer/contact
phoneHref: "tel:+15554102280",             // ← keep this matching: digits only, with country code
email: "hello@example.com",
```
> `phoneHref` is the "click to call" version. If your number is `(555) 410-2280`, the href is `tel:+15554102280` (a `+1`, then the 10 digits, no spaces).

### Address & hours
```ts
address: { street: "55 Foundry Road", city: "Brookhaven", state: "PA", zip: "19000",
           display: "55 Foundry Road, Brookhaven, PA 19000" },
hours: [
  { days: "Mon–Fri", time: "7:00am–5:00pm" },
  { days: "Saturday", time: "By Appointment" },
],
```
Add or remove `{ days, time }` lines to match your schedule.

### Social links
```ts
social: { facebook: "https://facebook.com/you", instagram: "", yelp: "" },
```
Leave any as `""` (empty) to hide that icon.

### Hero (the big top section)
```ts
hero: {
  headline: "Remodels Built to Last, Done On Time",
  headlineHighlight: "Last",   // ← this word gets your accent color. Must appear in the headline.
  subheadline: "A licensed, insured local crew…",
  badgeText: "Licensed & Insured • 15+ Years • Free Estimates",
  primaryCTA:   { label: "Get a Free Estimate", href: "/contact" },
  secondaryCTA: { label: "View Services", href: "/services" },
  trustBadges: [ { text: "Licensed & Insured" }, … ],
  bgImage: "/placeholder-wide.svg",   // ← your hero photo (see §5)
},
```

### Services / products
```ts
services: [
  { title: "Kitchen & Bath Remodels", desc: "Full kitchen and bathroom…", img: "/placeholder-wide.svg" },
  …
],
```
Each `{ title, desc, img }` is one card. Add or remove cards freely.

### About, Stats, Process, Testimonials, FAQ
Same idea — readable labels, edit the text in the quotes. `testimonials` are customer quotes; `faq` is question/answer pairs. Add or remove items as needed.

### CTA & footer
```ts
cta: { heading: "Ready to Start Your Project?", subheading: "Call us or send a message…" },
footerTagline: "Remodels & additions done right — Brookhaven, PA",
copyrightName: "Ironwood Builders LLC",
```

---

## 5. Images — names, alt text & SEO

Images live in the **`public/`** folder, and **every image path is set in `config.ts`.** That means you should give your photos **real, descriptive names** — it looks professional *and* helps you show up in Google Image search. Don't keep the `placeholder-…` names.

### Where each image is set (in `config.ts`)
| Config line | Where it appears |
|---|---|
| `hero: { bgImage: "…" }` | The big hero background |
| `services: [{ img: "…" }]` | Each service card |
| `about: { image: "…" }` | The about section photo |
| `schema: { image: "…" }` | The image Google/social uses |
| `seo: { ogImage: "…" }` | The preview image when your link is shared |
| `gallery: [{ src: "…" }]` | *(if your template has a gallery)* each gallery photo |

### How to swap an image (the right way)
1. Name your photo descriptively, **lowercase with hyphens**:
   ✅ `kitchen-remodel-brookhaven.jpg`  ❌ `IMG_4821.jpg`  ❌ `placeholder-wide.svg`
2. Drop it into the **`public/`** folder.
3. Update the matching line in `config.ts` to point to it:
   ```ts
   bgImage: "/kitchen-remodel-brookhaven.jpg",   // ← was "/placeholder-wide.svg"
   ```
   *(The path always starts with `/` and matches the file name in `public/` exactly, including `.jpg` vs `.png`.)*

### Alt text (don't skip — it's free SEO)
Some images have **alt text** (a description for Google + screen readers):
```ts
about: { …, imageAlt: "Kitchen remodel by Ironwood Builders in Brookhaven, PA" },
gallery: [ { src: "/deck-build.jpg", alt: "New cedar deck built in Brookhaven" } ],
```
Write what's actually in the photo, naturally including your service + town.

### The browser tab icon (favicon)
`public/favicon.svg` is the little icon in the browser tab. Replace it with your logo (a square SVG or PNG works; if you use a PNG, name it `favicon.png` and it'll still work).

### Recommended sizes
- Hero / wide images: **1600×900**
- About / card images: **1200×900**
- Share image (`ogImage`): **1200×630**
- Keep files under ~300 KB (compress at squoosh.app) so the site stays fast.

---

## 6. Colors & fonts

Open **`src/styles/global.css`**. Near the top:
```css
--brand-primary: #1e40af;   /* main color — buttons, links, headings */
--brand-accent:  #f59e0b;   /* highlight — the colored word + accents */
--font-body: "Inter";       /* the website font */
```
Change the hex codes to your brand colors (use your logo's colors). The **whole site** recolors instantly. To change the font, swap the name **and** update the matching Google Fonts link in `src/layouts/Layout.astro` (one line near the top).

---

## 7. Every page, and what controls it

You almost never edit page files — they build from `config.ts`. But here's what's behind each, in case you're curious:

| Page file | Built from |
|---|---|
| `src/pages/index.astro` | Home — pulls every section from `config.ts` |
| `src/pages/services.astro` | Your `services` list |
| `src/pages/about.astro` | Your `about` + `stats` + `process` |
| `src/pages/contact.astro` | Contact form + your contact info/hours |
| `src/pages/blog/` | Your blog posts (see §9) |
| `src/pages/privacy.astro` / `terms.astro` | Auto-generated from your business + `legal` settings |
| `src/pages/404.astro` | The "not found" page |

> Want to reorder or remove a section on the homepage? That's the only time you'd open `index.astro` — each section is clearly commented (`<!-- ===== Services ===== -->`). Delete a whole block to remove that section.

---

## 8. Optional features

All optional. Leave the field empty or `"none"` to hide it.

### ✅ Contact form (do this one)
The form already works — it just needs a free key so submissions email to you:
1. Go to **web3forms.com**, type your email, copy the **Access Key**.
2. Paste it:
   ```ts
   web3formsKey: "paste-your-key-here",
   ```
*(Optional spam protection: get a free Cloudflare **Turnstile** site key and paste it into `turnstilesiteKey`.)*

### Online booking / calendar
```ts
booking: { provider: "cal", url: "https://cal.com/your-name", label: "Book Now" },
```
Use a free **Cal.com** or **Calendly** link. `provider: "none"` hides it.

### Analytics (visitor stats — for your monthly reports)
```ts
analytics: { provider: "plausible", siteId: "yourdomain.com" },
```
Supports `plausible`, `umami`, or `ga4` (Google Analytics — use your `G-XXXX` ID as `siteId`).

### Google Reviews
Get an embed snippet from a widget (e.g. **Elfsight**) or your Google Business profile and paste it:
```ts
googleReviewsEmbed: "<paste embed code here>",
```

### Map
Google Maps → **Share → Embed a map** → copy the `<iframe…>` code → paste:
```ts
googleMapsEmbed: "<paste iframe here>",
```

---

## 9. The blog

Posts live in **`src/content/blog/`**. To add one, copy an existing `.md` file, rename it (the file name becomes the URL), and edit:
```markdown
---
title: "5 Signs You Need a New Roof"
description: "One sentence that shows up in Google search results."
pubDate: 2026-07-01
image: "/roof-inspection.jpg"   # optional cover photo
---

Write your article here in plain text. Leave a blank line between paragraphs.

## You can use headings

- and bullet points
```
Save it and it appears on `/blog` and in your sitemap automatically. **One post a month is great for SEO.**

---

## 10. SEO checklist

Most SEO is automatic (titles, meta tags, sitemap, structured data). To get the most out of it:
- [ ] Write a clear, specific `description` (and `tagline`) including your **service + town**.
- [ ] Set your real `url` + `astro.config.mjs` `site:` to your domain.
- [ ] Use **descriptive image file names** + **alt text** (§5).
- [ ] Publish a **blog post** now and then.
- [ ] After launch: claim your **Google Business Profile** and add the site link.

---

## 11. Going live

The site builds to plain files, so it hosts **free**:

1. Build it:
   ```
   npm run build
   ```
   This creates a **`dist/`** folder.
2. **Easiest (no account fuss):** drag the `dist/` folder onto **app.netlify.com/drop** → instant live URL.
3. **Best (auto-updates + custom domain):** push this folder to **GitHub**, connect it to **Cloudflare Pages** or **Netlify** with:
   - Build command: `npm run build`
   - Output directory: `dist`
   Then point your domain at it in the host's dashboard.

The included `public/_headers` file adds security headers automatically on Cloudflare/Netlify. *(On Vercel, those go in a `vercel.json` instead.)*

---

## 12. Troubleshooting

| Problem | Fix |
|---|---|
| "deprecated" warnings on install | Normal npm noise — ignore. |
| An image isn't showing | The name in `config.ts` must **exactly** match the file in `public/`, including `.jpg`/`.png`. |
| Site won't build after an edit | You likely deleted a comma or quote in `config.ts`. Undo your last change — the error message names the line number. |
| Preview looks frozen/broken | Stop with `Ctrl+C`, run `npm run dev` again. |
| Headline color word isn't colored | `headlineHighlight` must be a word that **actually appears** in `headline`. |
| Form submits but no email | You didn't paste your `web3formsKey` (§8). |

---

## Speed tools (in the project root)

- **[`CLIENT-INTAKE.md`](../../CLIENT-INTAKE.md)** — send this questionnaire to your client first. Every answer maps to a field in `config.ts`.
- **[`AI-SETUP-PROMPT.md`](../../AI-SETUP-PROMPT.md)** — paste your client's details into this prompt, feed it to Claude or ChatGPT, and get a finished `config.ts` in 30 seconds.
- **[`DEPLOY-GUIDE.md`](../../DEPLOY-GUIDE.md)** — step-by-step deploy to Cloudflare Pages or Netlify with custom domains and a post-launch checklist.

---

**That's everything.** One config file, well-named images, paste a key, deploy. If you get stuck, reach out — I'm happy to help you get it live.
