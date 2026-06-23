// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client.
// Demo content is fictional; swap images in /public + set domain.
// ============================================================

export const siteConfig = {
  name: "Apex Roofing Co.",
  legalName: "Apex Roofing Co. LLC",
  tagline: "Roofs done right, rain or shine",
  description:
    "Licensed, insured roofing contractor for roof replacement, repairs, storm and insurance work, and gutters. Free inspections and honest, no-pressure quotes.",
  url: "https://example.com",
  foundedYear: 2007,

  phone: "(555) 555-0144",
  phoneHref: "tel:+15555550144",
  email: "hello@example.com",

  address: {
    street: "88 Summit Avenue",
    city: "Glenwood",
    state: "CO",
    zip: "81600",
    display: "88 Summit Avenue, Glenwood, CO 81600",
  },

  hours: [
    { days: "Mon–Fri", time: "7:00am–6:00pm" },
    { days: "Saturday", time: "By Appointment" },
    { days: "Sunday", time: "Closed" },
  ],
  openingHours: "Mo-Fr 07:00-18:00",

  social: { facebook: "https://facebook.com/example", instagram: "", yelp: "" },

  navLinks: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    headline: "A Roof You Can Stop Worrying About",
    headlineHighlight: "Stop Worrying",
    subheadline:
      "Licensed, insured, and local. Roof replacement, leak repairs, storm and insurance work, and gutters — backed by a written workmanship warranty.",
    badgeText: "Licensed & Insured • Free Inspections • Storm Specialists",
    primaryCTA: { label: "Get a Free Inspection", href: "/contact" },
    secondaryCTA: { label: "Our Services", href: "/services" },
    trustBadges: [
      { text: "Licensed & Insured" },
      { text: "Insurance Claim Help" },
      { text: "Workmanship Warranty" },
    ],
    bgImage: "/suburban-homes-new-roof.jpg",
    videoUrl: "/roofing-video.mp4",
  },

  servicesHeading: "Roofing Services",
  servicesSubheading: "From a single leak to a full tear-off, one accountable crew handles it all.",
  services: [
    {
      title: "Roof Replacement",
      desc: "Full tear-off and replacement in asphalt shingle, metal, and flat systems — installed to manufacturer spec and backed by warranty.",
      img: "/suburban-homes-new-roof.jpg",
    },
    {
      title: "Repairs & Leaks",
      desc: "Fast, lasting fixes for leaks, missing shingles, flashing failures, and damaged decking — with a clear quote before we start.",
      img: "/roof-repair.jpg",
    },
    {
      title: "Storm & Insurance Work",
      desc: "Hail and wind damage assessments, documentation, and direct help working with your insurance adjuster through the claim.",
      img: "/roof-repair2.jpg",
    },
  ],

  about: {
    heading: "Local, Licensed, and Accountable",
    body: "Apex Roofing has protected homes across the area since 2007. We show up when we say we will, keep the site clean, haul away every nail, and stand behind the work in writing. No high-pressure sales — just an honest inspection and a roof that lasts.",
    image: "/roof-repair.jpg",
    imageAlt: "Apex Roofing crew repairing a residential roof",
    ctaLabel: "Book a Free Inspection",
  },

  stats: [
    { label: "Years Roofing", value: "18+" },
    { label: "Roofs Installed", value: "2,000+" },
    { label: "Average Rating", value: "4.9/5" },
    { label: "Warranty", value: "Up to 25 yrs" },
  ],

  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Free Inspection", desc: "We climb up, document the condition with photos, and tell you straight what your roof actually needs." },
    { n: 2, title: "Clear Quote", desc: "You get an itemized quote and timeline — and help filing an insurance claim if there's storm damage." },
    { n: 3, title: "Install Day", desc: "Our crew protects your landscaping, tears off, installs, and cleans up — usually in a day or two." },
    { n: 4, title: "Final Walk & Warranty", desc: "We magnet-sweep for nails, walk the job with you, and register your manufacturer and workmanship warranties." },
  ],

  testimonialsHeading: "What Homeowners Say",
  testimonials: [
    { name: "The Bauers", text: "After the hail storm they handled the whole insurance claim. New roof in two days and the yard was spotless." },
    { name: "Liz M.", text: "Fixed a leak two other companies couldn't find. Honest, on time, and fairly priced." },
    { name: "Carlos R.", text: "No pressure, no upsell — just a clear inspection and a great-looking roof. Highly recommend." },
    { name: "Dana & Phil", text: "Crew was professional and the workmanship warranty gave us real peace of mind." },
  ],

  googleReviewsEmbed: "",

  faqHeading: "Frequently Asked Questions",
  faq: [
    { q: "Do you offer free inspections?", a: "Yes — we'll inspect your roof, document it with photos, and give you an honest assessment at no cost." },
    { q: "Can you help with insurance claims?", a: "Absolutely. We document storm damage and work directly with your adjuster to make the claim process painless." },
    { q: "Are you licensed and insured?", a: "Fully licensed and insured. We're happy to provide documentation before any work begins." },
    { q: "What warranty do you offer?", a: "Most roofs include up to a 25-year manufacturer warranty plus our written workmanship warranty." },
  ],

  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  cta: {
    heading: "Worried About Your Roof?",
    subheading: "Get a free, no-pressure inspection. We respond within one business day.",
  },

  footerTagline: "Roofs done right — Glenwood, CO",
  copyrightName: "Apex Roofing Co. LLC",

  googleMapsEmbed: "",

  schema: {
    type: "RoofingContractor",
    priceRange: "$$",
    areaServed: "Glenwood, CO and surrounding area",
    image: "/suburban-homes-new-roof.jpg",
  },

  seo: { ogImage: "/suburban-homes-new-roof.jpg" },
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Book a Free Inspection" },
  blog: { enabled: true, heading: "Roofing Tips", subheading: "Straight talk on roofs, storms, and protecting your home." },
  legal: { jurisdiction: "the State of Colorado", lastUpdated: "2026-06-22", usesCookies: false },
} satisfies SiteConfig;
