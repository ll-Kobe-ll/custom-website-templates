// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client
// Demo content is fictional. Swap images in /public, set the
// domain, fill real details, and the whole site updates.
// ============================================================

export const siteConfig = {
  // ── Business Identity ──────────────────────────────────────
  name: "Axis Precision Machining",
  legalName: "Axis Precision Machining Inc.",
  tagline: "Precision CNC machining & fabrication",
  description:
    "ISO-minded CNC machine shop offering precision milling, turning, and prototyping. Tight tolerances, fast turnarounds, and parts you can trust — from one-offs to production runs.",
  url: "https://example.com",

  // ── Contact ────────────────────────────────────────────────
  phone: "(555) 555-0134",
  phoneHref: "tel:+15555550134",
  email: "quotes@example.com",

  // ── Address ────────────────────────────────────────────────
  address: {
    street: "3815 Industrial Parkway",
    city: "Riverton",
    state: "MI",
    zip: "48000",
    display: "3815 Industrial Parkway, Riverton, MI 48000",
  },

  // ── Hours ──────────────────────────────────────────────────
  hours: [
    { days: "Mon–Fri", time: "7am–5pm" },
    { days: "Saturday", time: "By Appointment" },
    { days: "Sunday", time: "Closed" },
  ],
  // Schema.org format used in JSON-LD
  openingHours: "Mo-Fr 07:00-17:00",

  // ── Social ─────────────────────────────────────────────────
  // Leave as "" to omit from schema sameAs array
  social: {
    facebook: "",
    instagram: "",
    yelp: "",
  },

  // ── Navigation ─────────────────────────────────────────────
  navLinks: [
    { label: "Capabilities", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // ── Hero Section ───────────────────────────────────────────
  hero: {
    // headlineHighlight word is colored with the accent color
    headline: "Precision Parts, Delivered On Time",
    headlineHighlight: "Precision",
    subheadline:
      "From rapid prototypes to production runs, we machine tight-tolerance parts in metals and plastics — with quoting that's fast and communication that's clear.",
    badgeText: "CNC Milling • Turning • Prototyping • Short-Run Production",
    primaryCTA: { label: "Request a Quote", href: "/contact" },
    secondaryCTA: { label: "Our Capabilities", href: "/services" },
    trustBadges: [
      { text: "Tolerances to ±0.0005\"" },
      { text: "Fast Quote Turnaround" },
      { text: "Prototype to Production" },
    ],
    bgImage: "/machine-shop.jpg",
    videoUrl: "/machine-shop-video.mp4",
  },

  // ── Capabilities / Services ────────────────────────────────
  servicesHeading: "Capabilities",
  servicesSubheading: "Multi-axis machining and finishing under one roof — send us a print and we'll handle the rest.",
  services: [
    {
      title: "CNC Milling",
      desc: "3-, 4-, and 5-axis milling for complex geometries in aluminum, steel, stainless, titanium, and engineering plastics. Tight tolerances held repeatably.",
      img: "/machine-shop-equipment.jpg",
    },
    {
      title: "CNC Turning",
      desc: "Live-tooling lathe work for precision shafts, bushings, and turned components — single parts through full production runs.",
      img: "/machine-shop-equipment2.jpg",
    },
    {
      title: "Prototyping & Finishing",
      desc: "Rapid prototypes, design-for-manufacturing feedback, plus deburring, anodizing, plating, and inspection coordination.",
      img: "/cnc-finished-product.jpg",
    },
  ],

  // ── Gallery ─────────────────────────────────────────────────
  galleryHeading: "The Shop Floor",
  gallerySubheading: "Multi-axis equipment, finished parts, and the workspace behind every job.",
  gallery: [
    { src: "/machine-shop.jpg", alt: "Machine shop floor with CNC equipment" },
    { src: "/machine-shop-equipment.jpg", alt: "CNC milling machine running a part" },
    { src: "/machine-shop-equipment2.jpg", alt: "CNC turning center with live tooling" },
    { src: "/cnc-finished-product.jpg", alt: "Finished precision-machined components" },
  ],

  // ── About Section ──────────────────────────────────────────
  about: {
    heading: "A Shop That Treats Your Parts Like Ours",
    body: "Axis Precision Machining is a family-run shop that pairs modern multi-axis equipment with old-school accountability. We quote fast, communicate clearly, and inspect everything before it ships. Whether you need one prototype or a recurring production run, you get the same attention to tolerance and timeline.",
    image: "/cnc-finished-product.jpg",
    imageAlt: "Precision-machined CNC parts ready for inspection",
    ctaLabel: "Request a Quote",
  },

  // ── Stats ──────────────────────────────────────────────────
  stats: [
    { label: "Years in Business", value: "18+" },
    { label: "Tightest Tolerance", value: "±0.0005\"" },
    { label: "On-Time Delivery", value: "99%" },
    { label: "Avg. Quote Turnaround", value: "24 hrs" },
  ],

  // ── Process Section ────────────────────────────────────────
  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Send Your Print", desc: "Upload a STEP file or drawing. We review for manufacturability and flag anything up front." },
    { n: 2, title: "Get a Quote", desc: "Receive a clear quote with pricing and lead time — usually within 24 hours." },
    { n: 3, title: "We Machine It", desc: "Your parts run on calibrated multi-axis equipment and are inspected before they leave." },
    { n: 4, title: "On-Time Delivery", desc: "Parts ship with inspection data and a contact for any follow-up runs." },
  ],

  // ── Testimonials ───────────────────────────────────────────
  testimonialsHeading: "Trusted by Engineers & OEMs",
  testimonials: [
    { name: "Procurement, Lakeside Robotics", text: "Quotes come back same-day and parts are dead-on to print. They've become our go-to for short-run brackets." },
    { name: "R&D Lead, Northwind Devices", text: "They caught a tolerance issue in our model before cutting a single chip. Saved us a full revision cycle." },
    { name: "Owner, Cedar Fabrication", text: "Reliable lead times and clean finishing. We sub out our toughest 5-axis work to Axis without worry." },
    { name: "Buyer, Summit Automation", text: "Consistent quality across hundreds of parts. Inspection data every time — exactly what we need." },
  ],

  // ── Google Reviews Embed ───────────────────────────────────
  // Paste a reviews-widget embed here. Leave "" to show the carousel above.
  googleReviewsEmbed: "",

  // ── FAQ ────────────────────────────────────────────────────
  faqHeading: "Common Questions",
  faq: [
    { q: "What file formats do you accept?", a: "We prefer STEP files for quoting, and we also accept IGES, Parasolid, and fully dimensioned PDF drawings." },
    { q: "What's your typical lead time?", a: "Prototypes often ship in 5–10 business days; production timelines depend on quantity and finishing. We confirm lead time on every quote." },
    { q: "What materials do you machine?", a: "Aluminum, steel, stainless, titanium, brass, copper, and engineering plastics like Delrin, PEEK, and polycarbonate." },
    { q: "Do you offer finishing and inspection?", a: "Yes — deburring, anodizing, plating, and powder coat through trusted partners, plus in-house and CMM inspection on request." },
  ],

  // ── Contact Form ───────────────────────────────────────────
  // Get your free access key at https://web3forms.com
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  // Get your site key at https://www.cloudflare.com/products/turnstile/
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA / Contact Section ──────────────────────────────────
  cta: {
    heading: "Have a Print to Quote?",
    subheading: "Send us your drawing or STEP file and we'll get a quote back fast — usually within a day.",
  },

  // ── Footer ─────────────────────────────────────────────────
  footerTagline: "Precision CNC machining & fabrication — Riverton, MI",
  copyrightName: "Axis Precision Machining Inc.",

  // ── Google Maps Embed ──────────────────────────────────────
  // Paste the full iframe embed from Google Maps → Share → Embed a map.
  // Leave as "" to hide the map from the footer.
  googleMapsEmbed: "",

  // ── Schema.org / JSON-LD ───────────────────────────────────
  schema: {
    type: "LocalBusiness",
    priceRange: "$$",
    areaServed: "Riverton, MI and nationwide shipping",
    image: "/machine-shop-equipment.jpg",
  },

  // ── SEO / OG ──
  seo: { ogImage: "/machine-shop-equipment.jpg" },

  // ── Analytics — to enable Google Analytics, change provider to "ga4" and
  //    paste your Measurement ID (format: G-XXXXXXXXXX). Also supports "plausible" and "umami". ──
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },

  // ── Booking / quote (set provider + url to enable) ──
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Request a Quote" },

  // ── Blog ──
  blog: { enabled: true, heading: "Shop Notes", subheading: "Machining tips, materials, and design-for-manufacturing advice." },

  // ── Legal ──
  legal: { jurisdiction: "the State of Michigan", lastUpdated: "2026-06-21", usesCookies: false },
} satisfies SiteConfig;
