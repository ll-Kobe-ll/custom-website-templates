// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client.
// Demo content is fictional; swap images in /public + set domain.
// ============================================================

export const siteConfig = {
  name: "Cornerstone Hardware",
  legalName: "Cornerstone Hardware Co.",
  tagline: "Your neighborhood hardware store",
  description:
    "A locally owned hardware store with tools, paint, plumbing and electrical parts, lawn & garden, and friendly staff who actually help you find the right part.",
  url: "https://example.com",
  foundedYear: 1986,

  phone: "(555) 555-0123",
  phoneHref: "tel:+15555550123",
  email: "hello@example.com",

  address: {
    street: "210 Main Street",
    city: "Millbrook",
    state: "VT",
    zip: "05000",
    display: "210 Main Street, Millbrook, VT 05000",
  },

  hours: [
    { days: "Mon–Fri", time: "7:00am–7:00pm" },
    { days: "Saturday", time: "8:00am–6:00pm" },
    { days: "Sunday", time: "9:00am–4:00pm" },
  ],
  openingHours: "Mo-Fr 07:00-19:00 Sa 08:00-18:00 Su 09:00-16:00",

  social: { facebook: "https://facebook.com/example", instagram: "", yelp: "" },

  navLinks: [
    { label: "Departments", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    headline: "The Right Part, and the Help to Find It",
    headlineHighlight: "Help",
    subheadline:
      "Tools, paint, plumbing, electrical, lawn & garden, and the kind of advice you can't get at a big box. Family-owned since 1986.",
    badgeText: "Family-Owned • Key Cutting • Propane Exchange",
    primaryCTA: { label: "Visit the Store", href: "/contact" },
    secondaryCTA: { label: "Our Departments", href: "/services" },
    trustBadges: [
      { text: "Knowledgeable Staff" },
      { text: "Open 7 Days" },
      { text: "Local & Independent" },
    ],
    bgImage: "/hardware-store.jpg",
    videoUrl: "/nuts-video.mp4",
  },

  servicesHeading: "Shop Our Departments",
  servicesSubheading: "Everything for the house, yard, and the project on your list — under one roof.",
  services: [
    {
      title: "Tools & Hardware",
      desc: "Hand and power tools, fasteners, fittings, and the small parts that are impossible to find anywhere else — plus staff who know where they are.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Paint & Supplies",
      desc: "Custom color matching, quality interior and exterior paint, stains, brushes, and everything to finish the job right.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Lawn, Garden & More",
      desc: "Seasonal lawn and garden, plumbing and electrical parts, key cutting, and propane tank exchange — your true one-stop shop.",
      img: "/placeholder-wide.svg",
    },
  ],

  about: {
    heading: "The Hardware Store You Grew Up With",
    body: "Cornerstone Hardware has anchored Main Street since 1986. We're independent, we stock the odd parts the big boxes don't, and our team would rather spend ten minutes helping you fix it right than sell you something you don't need.",
    image: "/hardware-store-tools.jpg",
    imageAlt: "Inside a friendly neighborhood hardware store",
    ctaLabel: "Come See Us",
  },

  stats: [
    { label: "Years on Main Street", value: "35+" },
    { label: "Departments", value: "12" },
    { label: "Average Rating", value: "4.9/5" },
    { label: "Open", value: "7 Days" },
  ],

  processHeading: "Why Shop Local",
  processSteps: [
    { n: 1, title: "Real Help", desc: "Tell us the problem — we'll find the part and tell you how to use it." },
    { n: 2, title: "Odd Parts", desc: "We stock the one-off fittings and fasteners the big stores skip." },
    { n: 3, title: "In & Out", desc: "No giant warehouse to wander. Get what you need and get back to it." },
    { n: 4, title: "Support Local", desc: "Every purchase keeps a Main Street business — and your neighbors — working." },
  ],

  testimonialsHeading: "What Neighbors Say",
  testimonials: [
    { name: "Greg P.", text: "They had the exact obscure faucet cartridge nobody else stocked, and showed me how to install it. Saved me a plumber." },
    { name: "Maria S.", text: "Color match was perfect and the staff actually knew what primer I needed. My go-to for every project." },
    { name: "The Donnellys", text: "Friendly, fast, and they sharpen our mower blades every spring. Love having a real hardware store in town." },
    { name: "Wes T.", text: "Key cutting, propane swap, and a bag of the right screws in five minutes. Can't beat it." },
  ],

  googleReviewsEmbed: "",

  faqHeading: "Good to Know",
  faq: [
    { q: "Do you cut keys and exchange propane?", a: "Yes to both — key cutting at the counter and propane tank exchange out front, every day we're open." },
    { q: "Can you match paint colors?", a: "We do custom color matching from a chip, a lid, or just about anything you bring in." },
    { q: "Do you carry parts for old fixtures?", a: "Often, yes. We specialize in the hard-to-find plumbing and hardware parts the big boxes don't stock." },
    { q: "What are your hours?", a: "Open seven days: Mon–Fri 7am–7pm, Saturday 8am–6pm, and Sunday 9am–4pm." },
  ],

  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  cta: {
    heading: "Got a Project? Come On In.",
    subheading: "Stop by, call, or send a message — we'll help you find exactly what you need.",
  },

  footerTagline: "Your neighborhood hardware store — Millbrook, VT",
  copyrightName: "Cornerstone Hardware Co.",

  googleMapsEmbed: "",

  schema: {
    type: "HardwareStore",
    priceRange: "$$",
    areaServed: "Millbrook, VT and nearby towns",
    image: "/hardware-store.jpg",
  },

  seo: { ogImage: "/hardware-store.jpg" },
  // Google Analytics: change provider to "ga4" and paste your Measurement ID (G-XXXXXXXXXX)
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Visit the Store" },
  blog: { enabled: true, heading: "Project Tips", subheading: "Practical how-tos and advice from the people behind the counter." },
  legal: { jurisdiction: "the State of Vermont", lastUpdated: "2026-06-22", usesCookies: false },
} satisfies SiteConfig;
