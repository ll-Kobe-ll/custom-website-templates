# Deploy Guide — From Build to Live Site

This guide covers deploying a finished template to a live URL. Three options from easiest to most professional.

---

## Before you deploy

Make sure your site builds clean:

```bash
npm run build -w "@sites/[template-name]"
```

This creates a `sites/[template-name]/dist/` folder with static HTML, CSS, JS, and images. That folder is your entire website — it runs anywhere that serves static files.

**Pre-flight checklist:**

- [ ] `config.ts` → `url:` is set to the client's real domain (e.g. `https://acmeroofing.com`)
- [ ] `astro.config.mjs` → `site:` matches the same domain
- [ ] `web3formsKey` is a real key (not `YOUR_WEB3FORMS_ACCESS_KEY`)
- [ ] Images in `public/` are real photos, not placeholders
- [ ] `analytics` provider is set if the client wants tracking
- [ ] Run `npm run build` one final time after all changes

---

## Option 1: Netlify Drop (fastest — 60 seconds, no account needed)

Best for: quick demos, showing a client what their site looks like before buying a domain.

1. Build the site: `npm run build -w "@sites/[template-name]"`
2. Open **[app.netlify.com/drop](https://app.netlify.com/drop)** in your browser
3. Drag the entire `sites/[template-name]/dist/` folder onto the page
4. Done — you get a live URL like `https://random-name-12345.netlify.app`

To add a custom domain later, create a free Netlify account and claim the site.

---

## Option 2: Cloudflare Pages via GitHub (recommended for production)

Best for: client sites with a custom domain. Free tier handles most local business traffic. Automatic SSL, global CDN, and auto-deploys when you push changes.

### First time setup

**Step 1 — Push to GitHub**

Create a new private repository on GitHub. You only need to push the specific site folder, not the whole monorepo:

```bash
# From the repo root
git init
git add .
git commit -m "initial site"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

> If you're deploying multiple client sites, each client should get their own repo. Copy the site folder + `packages/kit` + root `package.json` + `package-lock.json` into a fresh folder for each client.

**Step 2 — Connect to Cloudflare Pages**

1. Log in to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Select your GitHub repo
3. Configure the build:

| Setting | Value |
|---|---|
| **Production branch** | `main` |
| **Build command** | `npm install && npm run build --workspace sites/[template-name]` |
| **Build output directory** | `sites/[template-name]/dist` |

4. Click **Save and Deploy**

The first build takes 1-2 minutes. You'll get a live URL like `https://your-repo.pages.dev`.

**Step 3 — Add a custom domain**

1. In your Cloudflare Pages project → **Custom domains** → **Set up a custom domain**
2. Enter the client's domain (e.g. `acmeroofing.com`)
3. If the domain's DNS is already on Cloudflare, it auto-configures
4. If the domain is elsewhere, Cloudflare gives you a CNAME record to add at the registrar:
   - **Type:** CNAME
   - **Name:** `@` (or `www`)
   - **Target:** `your-repo.pages.dev`
5. SSL is automatic — it provisions a certificate within a few minutes

**Step 4 — Verify**

- Visit the custom domain — should load with HTTPS
- Check that the security headers are working (the `_headers` file in `public/` handles this on Cloudflare/Netlify automatically)
- Test the contact form — submit a test message and confirm it arrives at the client's email
- Share the URL on Facebook/LinkedIn/iMessage and confirm the OG preview image shows correctly

### Updating the site later

```bash
# Make your changes to config.ts, images, blog posts, etc.
npm run build -w "@sites/[template-name]"   # test locally
git add .
git commit -m "update services copy"
git push
```

Cloudflare auto-deploys on push. The updated site is live in ~1 minute.

---

## Option 3: Netlify via GitHub (alternative to Cloudflare)

Same flow as Cloudflare Pages, different host. Netlify's free tier is generous and the UI is straightforward.

1. Push to GitHub (same as above)
2. Log in to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → select your repo
3. Build settings:

| Setting | Value |
|---|---|
| **Build command** | `npm install && npm run build --workspace sites/[template-name]` |
| **Publish directory** | `sites/[template-name]/dist` |

4. Click **Deploy site**
5. Add a custom domain under **Domain management** → **Add custom domain**
6. Netlify gives you DNS records to add at your registrar (or you can use Netlify DNS)

---

## Deploying multiple client sites from the monorepo

Each client site is independent — you can deploy them to different hosts, different domains, different accounts. Two approaches:

### Approach A: One repo per client (cleaner)

Copy these files into a new folder for each client:

```
client-site/
├── packages/kit/          ← copy from monorepo
├── sites/[template]/      ← copy the template they bought
├── package.json           ← copy from monorepo root
├── package-lock.json      ← copy from monorepo root
└── tsconfig.json          ← copy from monorepo root
```

Push each to its own GitHub repo. Update the build command to match the template name.

### Approach B: One repo, multiple Cloudflare Pages projects

Keep the monorepo as-is. Create a separate Cloudflare Pages project for each client, each pointing at the same repo but with a different build command and output directory:

| Client | Build command | Output directory |
|---|---|---|
| Client A (restaurant) | `npm install && npm run build --workspace sites/restaurant` | `sites/restaurant/dist` |
| Client B (dental) | `npm install && npm run build --workspace sites/dental-practice` | `sites/dental-practice/dist` |

This works but every push rebuilds all projects. Approach A is cleaner for production.

---

## Post-launch checklist

After the site is live on the client's domain:

- [ ] **Google Search Console** — add and verify the domain, submit the sitemap (`https://clientdomain.com/sitemap-index.xml`)
- [ ] **Google Business Profile** — add the website URL to the client's GBP listing
- [ ] **Test the contact form** — submit from a phone and a desktop, confirm email delivery
- [ ] **Test on mobile** — check the floating call button, hamburger nav, all sections
- [ ] **Lighthouse audit** — run in Chrome DevTools (target 90+ on Performance, SEO, Accessibility, Best Practices)
- [ ] **Social share test** — paste the URL into Facebook, LinkedIn, or iMessage and confirm the preview card (title, description, image) looks correct
- [ ] **Set up analytics** — if using GA4, verify real-time data is flowing in the GA4 dashboard
- [ ] **Schedule the first blog post** — having fresh content within the first week signals to Google that the site is active

---

## Troubleshooting deploys

| Problem | Fix |
|---|---|
| Build fails on Cloudflare/Netlify | Run `npm run build` locally first — if it works locally, the issue is usually the build command or output directory path in the host's settings. Double-check for typos. |
| Site loads but images are broken | Image paths in `config.ts` must start with `/` and match the filename in `public/` exactly (case-sensitive). |
| Custom domain shows "not secure" | SSL certificate takes up to 15 minutes to provision. Wait and refresh. If it persists, check that DNS records point to the right place. |
| OG image not showing when shared | Social platforms cache aggressively. Use [opengraph.xyz](https://opengraph.xyz) to test. If the image is an SVG, replace it with a JPG/PNG (1200x630) — social platforms don't render SVG. |
| Contact form submissions not arriving | Verify the `web3formsKey` is correct and active at [web3forms.com](https://web3forms.com). Check spam folders. |
| Old version still showing after deploy | Clear browser cache or open in incognito. Cloudflare's CDN cache clears automatically within a few minutes. |
