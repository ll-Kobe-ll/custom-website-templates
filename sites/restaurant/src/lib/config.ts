// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client
// Demo content is fictional. Swap images in /public, set the
// domain, fill real details, and the whole site updates.
// ============================================================

export const siteConfig = {
  // ── Business Identity ──────────────────────────────────────
  name: "The Copper Skillet",
  legalName: "The Copper Skillet LLC",
  tagline: "Scratch-made comfort food in the heart of town",
  description:
    "A cozy neighborhood restaurant serving scratch-made American comfort food, local craft beer, and weekend brunch. Family-owned, open seven days.",
  url: "https://example.com",

  // ── Contact ────────────────────────────────────────────────
  phone: "(555) 248-1990",
  phoneHref: "tel:+15552481990",
  email: "hello@example.com",

  // ── Address ────────────────────────────────────────────────
  address: {
    street: "118 Market Street",
    city: "Maple Grove",
    state: "OR",
    zip: "97000",
    display: "118 Market Street, Maple Grove, OR 97000",
  },

  // ── Hours ──────────────────────────────────────────────────
  hours: [
    { days: "Mon–Thu", time: "11am–9pm" },
    { days: "Fri–Sat", time: "11am–10pm" },
    { days: "Sunday", time: "9am–3pm (Brunch)" },
  ],
  // Schema.org format used in JSON-LD
  openingHours: "Mo-Th 11:00-21:00 Fr-Sa 11:00-22:00 Su 09:00-15:00",

  // ── Social ─────────────────────────────────────────────────
  // Leave as "" to omit from schema sameAs array
  social: {
    facebook: "https://facebook.com/example",
    instagram: "https://instagram.com/example",
    yelp: "",
  },

  // ── Navigation ─────────────────────────────────────────────
  navLinks: [
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // ── Hero Section ───────────────────────────────────────────
  hero: {
    // headlineHighlight word is colored with the accent color
    headline: "Comfort Food, Made From Scratch",
    headlineHighlight: "Scratch",
    subheadline:
      "Seasonal plates, local craft beer, and weekend brunch in a warm, welcoming room. No fuss — just really good food.",
    badgeText: "Open 7 Days • Brunch Sundays • Local & Family-Owned",
    primaryCTA: { label: "Reserve a Table", href: "/contact" },
    secondaryCTA: { label: "View the Menu", href: "/menu" },
    trustBadges: [
      { text: "Scratch Kitchen" },
      { text: "Local Craft Beer" },
      { text: "Weekend Brunch" },
    ],
    bgImage: "/restaurant-vibe.jpg",
    videoUrl: "/bar-video.mp4",
  },

  // ── Menu / Services ────────────────────────────────────────
  servicesHeading: "On the Menu",
  servicesSubheading: "A rotating menu built around what's fresh and in season.",
  services: [
    {
      title: "Brunch",
      desc: "Buttermilk pancakes, smoked-bacon hash, and our signature skillet eggs. Served every Sunday from 9am with bottomless coffee.",
      img: "/restaurant-food.jpg",
    },
    {
      title: "Lunch & Dinner",
      desc: "Hand-pressed burgers, slow-braised short rib, seasonal salads, and weekly chef specials made from scratch in-house.",
      img: "/restaurant-food2.jpg",
    },
    {
      title: "Drinks & Dessert",
      desc: "Rotating local taps, a tight natural-wine list, house cocktails, and a from-scratch dessert board that changes weekly.",
      img: "/restaurant-bar.jpg",
    },
  ],

  // ── About Section ──────────────────────────────────────────
  about: {
    heading: "A Neighborhood Table",
    body: "The Copper Skillet started with a simple goal: cook honest food, treat people well, and become the kind of place where regulars feel at home. Everything on our menu is made in-house, from the bread to the dressings, using ingredients from growers we actually know.",
    image: "/customer-eating.jpg",
    imageAlt: "Guests enjoying a meal at The Copper Skillet",
    ctaLabel: "Reserve a Table",
  },

  // ── Stats ──────────────────────────────────────────────────
  stats: [
    { label: "Years Serving", value: "12+" },
    { label: "Dishes Made", value: "Scratch" },
    { label: "Local Taps", value: "16" },
    { label: "Average Rating", value: "4.8/5" },
  ],

  // ── Process Section ────────────────────────────────────────
  processHeading: "How to Join Us",
  processSteps: [
    { n: 1, title: "Reserve", desc: "Book a table online or give us a call — walk-ins always welcome too." },
    { n: 2, title: "Settle In", desc: "Grab a seat, order a drink, and let our team walk you through the specials." },
    { n: 3, title: "Dig In", desc: "Enjoy scratch-made plates brought out fresh from our open kitchen." },
    { n: 4, title: "Come Back", desc: "Join our regulars list for first dibs on seasonal menus and events." },
  ],

  // ── Testimonials ───────────────────────────────────────────
  testimonialsHeading: "What Guests Are Saying",
  testimonials: [
    { name: "Dana R.", text: "Best brunch in town, hands down. The skillet eggs are worth the wait every single Sunday." },
    { name: "Marcus T.", text: "Cozy room, friendly staff, and the short rib literally fell apart. We're here every other week now." },
    { name: "Priya N.", text: "Great beer list and a kitchen that clearly cares. It feels like eating at a friend's place." },
    { name: "Sam & Leigh", text: "Our go-to date-night spot. The seasonal menu means it's a little different every time." },
  ],

  // ── Google Reviews Embed ───────────────────────────────────
  // Paste a reviews-widget embed here. Leave "" to show the carousel above.
  googleReviewsEmbed: "",

  // ── FAQ ────────────────────────────────────────────────────
  faqHeading: "Good to Know",
  faq: [
    { q: "Do you take reservations?", a: "Yes — reserve online or by phone. We hold a portion of the room for walk-ins every night." },
    { q: "Are you kid- and family-friendly?", a: "Absolutely. We have a kids' menu, high chairs, and a relaxed room that welcomes families." },
    { q: "Do you have vegetarian and gluten-free options?", a: "We do. Several dishes are vegetarian, and our team is happy to flag gluten-free choices and modifications." },
    { q: "Can you host private events?", a: "Yes. We host private dinners and small parties — call us and we'll help plan the menu and details." },
  ],

  // ── Contact Form ───────────────────────────────────────────
  // Get your free access key at https://web3forms.com
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  // Get your site key at https://www.cloudflare.com/products/turnstile/
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA / Contact Section ──────────────────────────────────
  cta: {
    heading: "Hungry Yet?",
    subheading: "Reserve a table, ask about private events, or just say hello. We'll get right back to you.",
  },

  // ── Footer ─────────────────────────────────────────────────
  footerTagline: "Scratch-made comfort food — Maple Grove, OR",
  copyrightName: "The Copper Skillet LLC",

  // ── Google Maps Embed ──────────────────────────────────────
  // Paste the full iframe embed from Google Maps → Share → Embed a map.
  // Leave as "" to hide the map from the footer.
  googleMapsEmbed: "",

  // ── Schema.org / JSON-LD ───────────────────────────────────
  schema: {
    type: "Restaurant",
    priceRange: "$$",
    areaServed: "Maple Grove, OR",
    image: "/restaurant-food.jpg",
  },

  // ── SEO / OG ──
  seo: { ogImage: "/restaurant-food.jpg" },

  // ── Analytics — to enable Google Analytics, change provider to "ga4" and
  //    paste your Measurement ID (format: G-XXXXXXXXXX). Also supports "plausible" and "umami". ──
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },

  // ── Booking (set provider + url to enable reservations link) ──
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Reserve a Table" },

  // ── Blog ──
  blog: { enabled: true, heading: "From the Kitchen", subheading: "Seasonal menus, events, and what's fresh this week." },

  // ── Legal ──
  legal: { jurisdiction: "the State of Oregon", lastUpdated: "2026-06-21", usesCookies: false },
} satisfies SiteConfig;
