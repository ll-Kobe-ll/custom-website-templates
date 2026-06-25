// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client.
// Demo content is fictional; swap images in /public + set domain.
// ============================================================

export const siteConfig = {
  name: "Cornerstone Hardware",
  legalName: "Cornerstone Hardware Co.",
  tagline: "Plumbing, fittings & hardware — in stock and ready",
  description:
    "A locally owned hardware and plumbing supply store stocking pipe, fittings, valves, PVC, water systems, and the hard-to-find parts — with staff who actually know plumbing.",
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
      "Deep inventory of pipe, fittings, valves, PVC, and water systems — plus the kind of advice you can't get at a big box. Family-owned since 1986.",
    badgeText: "Pipe • Fittings • Valves • Water Systems",
    primaryCTA: { label: "Visit the Store", href: "/contact" },
    secondaryCTA: { label: "Our Departments", href: "/services" },
    trustBadges: [
      { text: "Staff Who Know Plumbing" },
      { text: "Deep PVF Inventory" },
      { text: "Local & Independent" },
    ],
    bgImage: "/hardware-store.jpg",
    videoUrl: "/nuts-video.mp4",
  },

  servicesHeading: "Shop Our Departments",
  servicesSubheading: "Pipe, fittings, valves, and water systems — the parts and the know-how, under one roof.",
  services: [
    {
      title: "Pipe & Fittings",
      desc: "Copper, brass, black, and galvanized fittings, nipples, couplings, and the copper press fittings the big boxes never seem to stock.",
      img: "/pipe-fittings-bins.jpg",
    },
    {
      title: "PVC, CPVC & Valves",
      desc: "A full wall of PVC and CPVC fittings, plus ball, gate, and check valves for water, gas, and irrigation lines.",
      img: "/pvc-fittings-aisle.jpg",
    },
    {
      title: "Water Systems & Filtration",
      desc: "Reverse-osmosis systems, water heaters, expansion tanks, softeners, and the connectors to tie it all together.",
      img: "/water-filtration-systems.jpg",
    },
  ],

  galleryHeading: "Browse the Aisles",
  gallerySubheading: "From copper fittings to water systems — a look at what's stocked on our shelves.",
  gallery: [
    { src: "/pipe-fittings-bins.jpg", alt: "Pipe fittings organized by size and type" },
    { src: "/pvc-fittings-aisle.jpg", alt: "PVC and CPVC fittings aisle" },
    { src: "/brass-fittings-aisle.jpg", alt: "Brass fittings and valves" },
    { src: "/copper-press-fittings.jpg", alt: "Copper press fittings and brass valves" },
    { src: "/water-filtration-systems.jpg", alt: "Water filtration and treatment systems" },
    { src: "/gas-pex-connectors.jpg", alt: "Gas and PEX connectors" },
  ],

  about: {
    heading: "The Plumbing & Hardware Pros on Main Street",
    body: "Cornerstone Hardware has anchored Main Street since 1986. We stock the deep plumbing and PVF inventory — copper, brass, PVC, valves, and water systems — that the big boxes skip, and our team would rather spend ten minutes helping you find the right fitting than sell you the wrong one.",
    image: "/hardware-store-tools.jpg",
    imageAlt: "Inside Cornerstone Hardware's plumbing aisle",
    ctaLabel: "Come See Us",
  },

  stats: [
    { label: "Years on Main Street", value: "35+" },
    { label: "Fittings & Parts Stocked", value: "10,000+" },
    { label: "Average Rating", value: "4.9/5" },
    { label: "Open", value: "7 Days" },
  ],

  processHeading: "Why Shop With Us",
  processSteps: [
    { n: 1, title: "Real Help", desc: "Tell us the job — we'll find the right fitting and tell you how to install it." },
    { n: 2, title: "Odd Parts", desc: "We stock the one-off fittings, valves, and adapters the big stores skip." },
    { n: 3, title: "In & Out", desc: "No giant warehouse to wander. Grab your parts and get back to the job." },
    { n: 4, title: "Support Local", desc: "Every purchase keeps a Main Street business — and your neighbors — working." },
  ],

  testimonialsHeading: "What Neighbors Say",
  testimonials: [
    { name: "Greg P.", text: "They had the exact obscure faucet cartridge nobody else stocked, and showed me how to install it. Saved me a plumber." },
    { name: "Maria S.", text: "Needed a weird PVC reducer for an irrigation repair — they had a whole wall of fittings and the right one in two minutes." },
    { name: "The Donnellys", text: "Friendly, fast, and they always have the brass fittings and valves I need for rental repairs. My go-to." },
    { name: "Wes T.", text: "Copper press fittings, a new expansion tank, and the right connectors in five minutes. Can't beat it." },
  ],

  googleReviewsEmbed: "",

  faqHeading: "Good to Know",
  faq: [
    { q: "Do you cut and thread pipe?", a: "Yes — we cut to length and thread black and galvanized pipe right at the counter." },
    { q: "Do you carry fittings for old fixtures?", a: "Often, yes. We specialize in the hard-to-find plumbing fittings and valves the big boxes don't stock." },
    { q: "Do you stock water heaters and filtration?", a: "We carry water heaters, expansion tanks, reverse-osmosis systems, softeners, and the connectors to install them." },
    { q: "What are your hours?", a: "Open seven days: Mon–Fri 7am–7pm, Saturday 8am–6pm, and Sunday 9am–4pm." },
  ],

  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  cta: {
    heading: "Got a Project? Come On In.",
    subheading: "Stop by, call, or send a message — we'll help you find exactly the part you need.",
  },

  footerTagline: "Plumbing, fittings & hardware — Millbrook, VT",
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
