// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client
// Demo content is fictional. Swap images in /public, set the
// domain, fill real details, and the whole site updates.
// ============================================================

export const siteConfig = {
  // ── Business Identity ──────────────────────────────────────
  name: "Clearwater Pool Care",
  legalName: "Clearwater Pool Care",
  tagline: "Cedar Springs' Pool Service Experts",
  description:
    "Reliable weekly pool maintenance, repairs, and chemical treatments in Cedar Springs, TX. Locally owned and operated. Honest pricing, no contracts.",
  url: "https://example.com",

  // ── Trust / Years in business ─────────────────────────────
  foundedYear: 2020,

  // ── Contact ────────────────────────────────────────────────
  phone: "(555) 014-7788",
  phoneHref: "tel:+15550147788",
  email: "hello@example.com",

  // ── Address ────────────────────────────────────────────────
  address: {
    street: "",
    city: "Cedar Springs",
    state: "TX",
    zip: "",
    display: "Cedar Springs, TX",
  },

  // ── Hours ──────────────────────────────────────────────────
  hours: [
    { days: "Mon–Sat", time: "7:00am–6:00pm" },
    { days: "Sunday", time: "By Appointment" },
  ],
  openingHours: "Mo-Sa 07:00-18:00",

  // ── Social ─────────────────────────────────────────────────
  social: {
    facebook: "",
    instagram: "https://www.instagram.com/clearwaterpoolcare/",
    instagramHandle: "@clearwaterpoolcare",
    yelp: "",
  },

  // ── Navigation ─────────────────────────────────────────────
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // ── Hero Section ───────────────────────────────────────────
  hero: {
    headline: "Pool Service You Can Actually Trust",
    headlineHighlight: "Trust",
    subheadline:
      "Locally owned, years of hands-on experience. Weekly maintenance, repairs, and chemical treatments at fair prices.",
    badgeText: "Cedar Springs • Oak Hollow • Riverbend, TX",
    primaryCTA: { label: "Get a Free Quote", href: "/contact" },
    secondaryCTA: { label: "Our Services", href: "/services" },
    trustBadges: [
      { text: "Locally Owned & Operated" },
      { text: "Reliable Weekly Service" },
      { text: "Honest, Affordable Pricing" },
    ],
    bgImage: "/placeholder-wide.svg",
    videoUrl: "",
  },

  // ── Services ───────────────────────────────────────────────
  servicesHeading: "What We Do",
  servicesSubheading:
    "From routine weekly maintenance to equipment repairs and specialty cleanups. We handle every aspect of pool care so you can just enjoy the water.",
  services: [
    {
      title: "Regular Maintenance",
      desc: "Weekly or bi-weekly cleaning visits that keep your pool consistently clear and swim-ready. We skim, vacuum, brush, and empty baskets every single time.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Water Care",
      desc: "Proper water chemistry is everything. We test and balance pH, chlorine, and alkalinity, then handle pool shocking and algae prevention to keep your water healthy.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Equipment Services",
      desc: "Pumps, filters, heaters, and automatic cleaners. We clean, repair, and replace equipment to keep your system running all season long.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Specialty Services",
      desc: "Green pool? Cloudy water? Dirty tile? We handle the tough jobs: green pool cleanups, cloudy water treatment, and tile and plaster cleaning.",
      img: "/placeholder-wide.svg",
    },
  ],

  // ── Service detail bullets (one entry per service above) ───
  serviceDetails: [
    {
      features: [
        "Weekly & bi-weekly cleaning schedules",
        "Skim debris from the surface",
        "Vacuum pool floor",
        "Brush walls & tiles",
        "Empty skimmer & pump baskets",
      ],
      highlight: "Same technician, same day, every week. You'll always know who's at your pool.",
    },
    {
      features: [
        "Water testing (pH, chlorine, alkalinity)",
        "Adding chemicals as needed",
        "Balancing pH & chlorine levels",
        "Pool shocking",
        "Algae prevention & treatment",
      ],
      highlight: "Balanced water protects your equipment and keeps your family swimming safely.",
    },
    {
      features: [
        "Pump & filter cleaning",
        "Filter cartridge replacement",
        "Pump repair & replacement",
        "Heater inspection & repair",
        "Automatic pool cleaner repair",
      ],
      highlight: "We catch small equipment issues before they become expensive repairs.",
    },
    {
      features: [
        "Green pool cleanups",
        "Cloudy water treatment",
        "Tile & plaster cleaning",
      ],
      highlight: "Most green pools are restored to swim-ready condition within 24–48 hours.",
    },
  ],

  // ── URL slugs for section anchors (one per service) ────────
  serviceSlugs: ["regular-maintenance", "water-care", "equipment-services", "specialty-services"],

  // ── Gallery ────────────────────────────────────────────────
  galleryHeading: "Our Work",
  gallerySubheading: "Clean, clear, and ready to swim. See the results we deliver for local homeowners.",
  gallery: [
    { src: "/placeholder-about.svg", alt: "Clean pool serviced by Clearwater Pool Care" },
    { src: "/placeholder-wide.svg", alt: "Green pool before chemical treatment" },
    { src: "/placeholder-wide.svg", alt: "Pool after chemical treatment by Clearwater Pool Care" },
    { src: "/placeholder-wide.svg", alt: "Pool filter cartridge cleaning service" },
    { src: "/placeholder-wide.svg", alt: "Crystal clear pool water in Cedar Springs, TX" },
  ],

  // ── About Section ──────────────────────────────────────────
  about: {
    heading: "Locally Owned. Personally Invested.",
    body: "Clearwater Pool Care was built on a simple idea: pool service should be reliable, honest, and affordable. We're not a franchise. We're your neighbors. Every pool we service gets treated like our own, and we never recommend work you don't actually need.",
    image: "/placeholder-about.svg",
    imageAlt: "Clean pool serviced by Clearwater Pool Care in Cedar Springs, TX",
    ctaLabel: "Get a Free Quote",
  },

  // ── Stats ──────────────────────────────────────────────────
  stats: [
    { label: "Years of Experience", value: "5" },
    { label: "Pools Serviced", value: "100+" },
    { label: "Service Area", value: "Cedar Springs" },
    { label: "Satisfaction", value: "100%" },
  ],

  // ── Process Section ────────────────────────────────────────
  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Free Quote", desc: "Call or text for a no-obligation quote. We'll ask a few questions about your pool and give you a straight answer on price." },
    { n: 2, title: "Schedule Service", desc: "We find a day and time that works for your schedule. Most clients get a weekly standing appointment." },
    { n: 3, title: "We Come to You", desc: "Our technician shows up on time and handles everything poolside. You don't have to be home." },
    { n: 4, title: "Enjoy Your Pool", desc: "Swim in a clean, balanced pool every week without lifting a finger. That's what we're here for." },
  ],

  // ── Trust Bar ──────────────────────────────────────────────
  trustFeatures: [
    { label: "Licensed & Insured", sub: "Fully covered for your protection" },
    { label: "No Contracts", sub: "Cancel anytime. No lock-in, no hassle." },
    { label: "Reliable Service", sub: "Same tech, same day, every week" },
    { label: "Fair Pricing", sub: "Transparent rates, no hidden fees" },
  ],

  // ── Service Area ───────────────────────────────────────────
  serviceAreaCities: ["Cedar Springs", "Oak Hollow", "Riverbend", "Maple Grove", "Lakeside", "Stonebridge", "Westfield", "Brookhaven"],
  serviceAreaHeading: "Proudly Serving the Cedar Springs Area",
  serviceAreaBody:
    "We cover the entire Cedar Springs area, from Oak Hollow and Riverbend to Maple Grove and Lakeside. If you're in the area and have a pool, we've got you covered.",

  // ── FAQ ────────────────────────────────────────────────────
  faqHeading: "Frequently Asked Questions",
  faq: [
    {
      q: "How often do you service pools?",
      a: "We offer weekly service, which is what we recommend for our climate. The heat and sun break down chemicals quickly, so once-a-week visits keep your water balanced and your pool consistently clean.",
    },
    {
      q: "What areas do you cover?",
      a: "We serve Cedar Springs and the surrounding area including Oak Hollow, Riverbend, Maple Grove, Lakeside, Stonebridge, Westfield, and Brookhaven. Not sure if we cover your neighborhood? Give us a call and we'll let you know.",
    },
    {
      q: "Are you licensed and insured?",
      a: "Yes. We're fully licensed and insured so you and your property are protected on every visit.",
    },
    {
      q: "Do you offer one-time cleanups?",
      a: "Yes. We offer one-time cleanups for pools that need a refresh, green pools, or move-in and move-out situations. Just give us a call and we'll assess what's needed.",
    },
    {
      q: "What does weekly service include?",
      a: "Every weekly visit includes skimming the surface, brushing the walls and tile, vacuuming, chemical testing and balancing, and a visual equipment check. If we spot anything that needs attention, we'll let you know.",
    },
    {
      q: "How do I get a quote?",
      a: "Just call or text us at (555) 014-7788. We'll get back to you quickly with a straightforward price. No surprise fees.",
    },
  ],

  // ── Contact Form ───────────────────────────────────────────
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA / Contact Section ──────────────────────────────────
  cta: {
    heading: "Ready for a Cleaner Pool?",
    subheading: "Call or text us for a free quote. We'll get back to you fast.",
  },

  // ── Footer ─────────────────────────────────────────────────
  footerTagline: "Reliable Pool Service in Cedar Springs, TX",
  copyrightName: "Clearwater Pool Care",

  // ── Google Maps Embed ──────────────────────────────────────
  // Paste the full iframe embed from Google Maps → Share → Embed a map.
  // Leave as "" to hide the map.
  googleMapsEmbed: `<iframe
    src="https://maps.google.com/maps?q=Cedar+Springs+TX&z=11&output=embed"
    width="100%"
    height="100%"
    style="border:0;"
    allowfullscreen=""
    loading="lazy"
    referrerpolicy="no-referrer-when-downgrade"
    title="Clearwater Pool Care service area — Cedar Springs, TX"
  ></iframe>`,

  // ── Schema.org / JSON-LD ───────────────────────────────────
  schema: {
    type: "LocalBusiness",
    priceRange: "$$",
    areaServed: "Cedar Springs, TX",
    image: "/placeholder-wide.svg",
  },

  // ── SEO / OG ──
  seo: { ogImage: "/placeholder-wide.svg" },

  // ── Analytics (set provider + siteId to enable) ──
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },

  // ── Booking / quote (set provider + url to enable) ──
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Get a Free Quote" },

  // ── Blog ──
  blog: { enabled: true, heading: "Pool Care Tips", subheading: "Simple advice to keep your water clean, clear, and swim-ready." },

  // ── Legal ──
  legal: { jurisdiction: "the State of Texas", lastUpdated: "2026-06-21", usesCookies: false },
} satisfies SiteConfig;
