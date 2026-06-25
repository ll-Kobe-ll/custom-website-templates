# AI Setup Prompt — Generate a Client Config in 30 Seconds

Copy the prompt below, fill in the blanks with your client's info, and paste the whole thing into **Claude** or **ChatGPT**. It will generate a complete, ready-to-paste `config.ts` for whichever template you're using.

---

## The prompt

```
I have an Astro website template for a local business. I need you to generate a complete config.ts file for a new client. Here is the client's information:

TEMPLATE: [which template — e.g. general-contractor, restaurant, hair-salon, dental-practice, hardware-store, machine-shop, fitness-studio, real-estate, professional-services]

BUSINESS NAME: [e.g. Summit Roofing & Repairs]
LEGAL NAME: [e.g. Summit Roofing LLC — or same as business name]
TAGLINE: [a short phrase, e.g. "Roofs built to last" — or leave blank and let the AI write one]
INDUSTRY / WHAT THEY DO: [e.g. residential and commercial roofing]
CITY, STATE, ZIP: [e.g. Asheville, NC 28801]
STREET ADDRESS: [e.g. 412 Hilltop Drive]
PHONE: [e.g. (828) 555-0199]
EMAIL: [e.g. info@summitroofing.com]
WEBSITE URL: [e.g. https://summitroofing.com]
FOUNDED YEAR: [e.g. 2012]

HOURS:
[e.g. Mon-Fri 7am-5pm, Saturday by appointment, Sunday closed]

SOCIAL LINKS (leave blank if none):
- Facebook: [url]
- Instagram: [url]
- Yelp: [url]

SERVICES (list 3-4 with a short description each):
1. [e.g. Roof Replacement — Full tear-off and replacement with 25-year architectural shingles]
2. [e.g. Roof Repair — Storm damage, leaks, flashing, and emergency patches]
3. [e.g. Gutters & Downspouts — Seamless aluminum gutters, gutter guards, and downspout routing]

KEY STATS (4 numbers they're proud of):
[e.g. 14 years in business, 2000+ roofs completed, 4.9 Google rating, lifetime warranty]

BRAND COLORS (if they have them):
- Primary: [e.g. #1e40af or "dark blue"]
- Accent: [e.g. #f59e0b or "amber/gold"]

ANY OTHER NOTES:
[e.g. "They want to emphasize storm damage repair" or "They serve 5 counties" or "They have a Cal.com booking link at cal.com/summit"]

---

Using the information above, generate a complete TypeScript config file that follows this exact structure. The file should:

1. Import SiteConfig: `import type { SiteConfig } from "@sites/kit/SiteConfig";`
2. Export: `export const siteConfig = { ... } satisfies SiteConfig;`
3. Include ALL sections: identity, contact, address, hours, social, navLinks, hero (with headline, headlineHighlight picking one impactful word, subheadline, badgeText, CTAs, trustBadges, bgImage), services (3-4 with title/desc/img using placeholder paths like "/service-1.jpg"), about, stats, processHeading + processSteps (4 steps showing how the business works), testimonials (4 realistic fictional reviews), faq (4 questions a real customer would ask), web3formsKey and turnstilesiteKey as "YOUR_WEB3FORMS_ACCESS_KEY" and "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY", cta, footer, schema (with the right @type for the industry), seo, analytics (provider: "none"), booking, blog, and legal.
4. Write compelling, conversion-focused copy — not generic filler. The hero headline should be punchy and specific to their service. Testimonials should sound like real people. FAQ answers should be genuinely helpful.
5. Use the phone format "(xxx) xxx-xxxx" for display and "tel:+1xxxxxxxxxx" for phoneHref.
6. Set url to their real domain and note they also need to update astro.config.mjs.
7. Image paths should be descriptive placeholders (e.g. "/roof-replacement-asheville.jpg") that tell the buyer what photo to add.

Output ONLY the complete config.ts file, ready to paste.
```

---

## Tips

- **Don't have all the info?** Fill in what you have and write "[AI: make something up]" for the rest. The AI will generate realistic placeholder content you can refine later.
- **Want it in a specific tone?** Add a note like "Write in a warm, friendly tone" or "Keep it professional and understated" or "Make it sound high-energy and bold."
- **Multiple services pages?** Add "Include serviceDetails with feature bullet points for each service" to get the extended service data.
- **Need blog posts too?** After you get the config, follow up with: "Now write 3 SEO blog posts for this business as Markdown files with frontmatter (title, description, pubDate, author). Topics should be things their customers would Google."
- **Preset swap?** If you're using a sub-niche preset (e.g. the `plumber.ts` preset from the trades template), just say "Use the plumber preset as a starting point and customize it for this client."

---

## After you paste the config

1. Save the output as `src/lib/config.ts` (replacing the demo config)
2. Update `astro.config.mjs` → `site:` to the client's domain
3. Update brand colors in `src/styles/global.css` if the AI suggested different ones
4. Swap placeholder image paths with real photos (the AI's descriptive names tell you what to shoot/source)
5. Paste your Web3Forms key and optional Turnstile key
6. Run `npm run dev` to preview, then `npm run build` to deploy
