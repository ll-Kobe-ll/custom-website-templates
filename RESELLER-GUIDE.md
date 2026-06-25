# Reseller Guide — Deploy a Client Site in Under an Hour

This guide walks you through taking any template in this system and turning it into a live client website. You can follow it yourself or paste the whole project folder into Claude / ChatGPT and say "walk me through setting up [template] for [client name]" — the docs are designed to work both ways.

---

## Overview: what you're selling

Each template is a **complete, production-ready website** — not a wireframe or a starting point. When a client pays you, they get:

- A fast, modern, multi-page website (Home, Services, About, Contact, Blog, Privacy, Terms, 404)
- Mobile-responsive with smooth scroll animations
- SEO optimized (meta tags, Open Graph, JSON-LD, sitemap, robots.txt)
- Google Analytics ready (one line to enable)
- Contact form with spam protection
- Blog for ongoing SEO content
- Hosted on Cloudflare Pages or Netlify (free tier works)

You customize it by editing **one config file** and swapping images. No coding required beyond basic text editing.

---

## Included tools

These documents ship with your templates — they're designed to save you time and make client work repeatable:

| Document | What it does |
|---|---|
| [`CLIENT-INTAKE.md`](CLIENT-INTAKE.md) | Ready-to-send questionnaire you copy and send to clients. Every answer maps 1:1 to `config.ts` — when they send it back, you fill in the config top to bottom. No guessing. |
| [`AI-SETUP-PROMPT.md`](AI-SETUP-PROMPT.md) | Copy-paste prompt for Claude or ChatGPT. Fill in client details, paste it in, and the AI generates a complete `config.ts` in 30 seconds. |
| [`DEPLOY-GUIDE.md`](DEPLOY-GUIDE.md) | Step-by-step deploy to Cloudflare Pages or Netlify with custom domains, SSL, and a post-launch checklist. |
| [`CATALOG.md`](CATALOG.md) | Which template fits which industry, layout descriptions, and tech stack reference. |

**Recommended workflow:**
1. Send the client `CLIENT-INTAKE.md` to collect their info
2. Paste their answers into the `AI-SETUP-PROMPT.md` prompt → get a config.ts
3. Review the AI output, swap images, paste form/analytics keys
4. Follow `DEPLOY-GUIDE.md` to go live

---

## Step-by-step: config → deploy

### 1. Pick the right template

See `CATALOG.md` for which template fits which industry. Copy the template folder or work directly in it.

### 2. Install dependencies

```bash
npm install
```

Run from the **root** of the project (not inside the site folder). This installs the shared kit and all site dependencies.

### 3. Start the dev server

```bash
npm run dev -w @sites/[template-name]
```

Open the URL it shows (usually `http://localhost:4321`). Keep it running — the site updates live as you edit.

### 4. Edit the config (15–30 minutes)

Open `sites/[template-name]/src/lib/config.ts`. Work top to bottom:

| Section | What to change |
|---|---|
| **Identity** | Business name, tagline, description, URL, founded year |
| **Contact** | Phone, email |
| **Address** | Street, city, state, zip |
| **Hours** | Days + times (also `openingHours` in machine-readable format) |
| **Social** | Facebook, Instagram, Yelp URLs |
| **Navigation** | Page labels (e.g. "Services" → "Menu" for a restaurant) |
| **Hero** | Headline, subheadline, badge text, CTA buttons, trust badges |
| **Services** | 3–4 service cards (title, description, image path) |
| **About** | Heading, body text, image |
| **Stats** | 4 key numbers (years, projects, rating, etc.) |
| **Process** | 3–4 steps showing how the business works |
| **Testimonials** | 4 client quotes (name + text) |
| **FAQ** | 4–6 questions and answers |
| **CTA** | Final call-to-action heading + subheading |
| **Schema** | JSON-LD `type` (see CATALOG.md for the right one) |

**The golden rule:** only edit text between the `"quotation marks"`. Don't delete commas, braces, or brackets.

### 5. Set brand colors (2 minutes)

Open `sites/[template-name]/src/styles/global.css`. Change two lines:

```css
--brand-primary: #your-color;   /* buttons, links, nav */
--brand-accent:  #your-color;   /* highlights, accents */
```

Use the client's brand colors. If they don't have brand colors, pick from the existing palette — it already looks good.

### 6. Swap images (10–20 minutes)

Replace the files in `sites/[template-name]/public/`:

| Image | Where it shows | Recommended size |
|---|---|---|
| Hero background (`bgImage` in config) | Homepage hero section | 1920×1080, <500KB |
| Service images (`services[].img`) | Service cards | 800×600, <200KB |
| About image (`about.image`) | About section | 800×600, <200KB |
| Favicon (`favicon.svg`) | Browser tab | Any SVG |

**SEO tip:** name images descriptively (`kitchen-remodel-brookhaven.jpg`, not `IMG_4821.jpg`). Update the `imageAlt` text in config to match.

### 7. Enable Google Analytics (1 minute)

In `config.ts`, find the `analytics` section and change:

```ts
analytics: { provider: "ga4", siteId: "G-XXXXXXXXXX" },
```

Replace `G-XXXXXXXXXX` with the client's GA4 Measurement ID. That's it — the tracking snippet is injected automatically. Plausible and Umami work the same way (change `provider` to `"plausible"` or `"umami"`).

### 8. Enable the contact form (2 minutes)

1. Go to [web3forms.com](https://web3forms.com) and create a free access key with the client's email
2. Paste the key into `config.ts`:
   ```ts
   web3formsKey: "your-actual-key-here",
   ```
3. (Optional) Add Cloudflare Turnstile for spam protection:
   ```ts
   turnstilesiteKey: "your-turnstile-site-key",
   ```

### 9. Set the domain

Two places:
- `config.ts` → `url: "https://clientdomain.com"`
- `astro.config.mjs` → `site: "https://clientdomain.com"`

### 10. Build and deploy

```bash
npm run build -w @sites/[template-name]
```

This creates a `sites/[template-name]/dist/` folder with static HTML files.

**Deploy to Cloudflare Pages (recommended, free):**
1. Push to GitHub
2. Connect the repo in Cloudflare Pages dashboard
3. Build command: `npm install && npm run build --workspace sites/[template-name]`
4. Output directory: `sites/[template-name]/dist`
5. Add the client's custom domain

**Deploy to Netlify (also free):**
1. Drag the `dist/` folder to Netlify's deploy page, or
2. Connect GitHub with the same build command pattern

---

## Blog posts (ongoing value)

Each site ships with 2 demo blog posts in `sites/[template-name]/src/content/blog/`. To add a new post:

1. Create a new `.md` file in that folder
2. Add frontmatter at the top:
   ```md
   ---
   title: "Your Post Title"
   description: "A short description for SEO."
   pubDate: 2026-07-15
   author: "Business Name"
   ---
   ```
3. Write the content in Markdown below the `---`
4. Rebuild and deploy

This is a great retainer deliverable — 1 SEO blog post per month justifies an ongoing fee.

---

## Booking integration (optional)

In `config.ts`:
```ts
booking: { provider: "cal", url: "https://cal.com/your-link", label: "Book Now" },
```

Supports `"cal"` (Cal.com), `"calendly"`, or `"none"` (disabled). The booking button appears automatically when configured.

---

## Using Claude / AI to set up a site

**The fast way:** use the ready-made prompt in [`AI-SETUP-PROMPT.md`](AI-SETUP-PROMPT.md). Fill in the client's details, paste it into Claude or ChatGPT, and get a complete `config.ts` back in 30 seconds.

**Other useful prompts** (paste the project into Claude and ask):

- "Walk me through setting up the general-contractor template for a client called [name] in [city]"
- "Rewrite the config.ts for a plumber called [name] using the trades template"
- "What do I need to change to deploy this to Cloudflare Pages?"
- "Write 3 blog posts for a dental practice about [topics]"
- "Review my config.ts and flag anything I missed or that looks wrong"

The project structure, config type system, and these docs give Claude enough context to guide accurately.

---

## Pricing guidance

| Service | Suggested price | What you deliver |
|---|---|---|
| Template setup (one-time) | $400–800 | Customized site, deployed to client domain |
| Monthly retainer | $150–250/mo | Hosting, edits, 1 blog post/mo, analytics report |
| Template resale (to developers) | $79–149 | Raw template, buyer customizes themselves |
| Add-on: logo design | $100–200 | Simple wordmark or icon |
| Add-on: copywriting | $150–300 | Rewrite all config content from scratch |
| Add-on: photo shoot coordination | $200+ | Source or coordinate professional photos |

---

## Favicon & social-share (OG) image

**Favicon** — each template ships with a branded `public/favicon.svg` (the business monogram in the brand color). To rebrand for a client, edit that SVG: change the `fill` color and the letter, or drop in the client's logo as `favicon.svg`. Modern browsers render SVG favicons directly.

**Social-share image (Open Graph)** — this is the picture that appears when the site's link is shared on Facebook, iMessage, LinkedIn, etc. It's set by `seo.ogImage` in `config.ts`, which points at the hero image by default.

> ⚠️ **Important:** social platforms do **not** render SVG OG images — they require a **PNG or JPG, 1200×630**. The easiest path: once you add a real hero **photo** (a `.jpg`), point `seo.ogImage` at it. A good hero photo doubles as a great share image with zero extra work. If you want a designed share card instead, make a 1200×630 PNG and set `ogImage` to it.

---

## File structure reference

```
sites/[template-name]/
├── src/
│   ├── lib/config.ts          ← 95% of your edits (all content)
│   ├── styles/global.css      ← brand colors + fonts (3 lines)
│   ├── pages/                 ← page templates (don't edit unless customizing layout)
│   ├── components/            ← Nav + Footer (don't edit unless customizing layout)
│   ├── layouts/Layout.astro   ← page wrapper (rarely edited)
│   └── content/blog/          ← Markdown blog posts
├── public/                    ← images, favicon, security headers
├── astro.config.mjs           ← site URL + build config
├── package.json               ← dependencies
├── tsconfig.json              ← TypeScript config
└── README.md                  ← detailed per-site setup guide
```

The shared kit (`packages/kit/`) provides SEO, analytics, contact form, blog engine, legal pages, scroll animations, and the base layout. You never need to edit the kit — it's infrastructure.
