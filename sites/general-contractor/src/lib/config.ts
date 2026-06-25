// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client
// Demo content is fictional. Swap images in /public, set the
// domain, fill real details, and the whole site updates.
// ============================================================

export const siteConfig = {
  // ── Identity ──
  name: "Ironwood Builders",
  legalName: "Ironwood Builders LLC",
  tagline: "Remodels & additions done right, on time",
  description:
    "Licensed general contractor specializing in kitchen and bath remodels, additions, and whole-home renovations. Honest quotes, clean job sites, and craftsmanship that lasts.",
  url: "https://example.com",
  foundedYear: 2009,

  // ── Contact ──
  phone: "(555) 555-0120",
  phoneHref: "tel:+15555550120",
  email: "hello@example.com",

  // ── Address ──
  address: {
    street: "55 Foundry Road",
    city: "Brookhaven",
    state: "PA",
    zip: "19000",
    display: "55 Foundry Road, Brookhaven, PA 19000",
  },

  // ── Hours ──
  hours: [
    { days: "Mon–Fri", time: "7:00am–5:00pm" },
    { days: "Saturday", time: "By Appointment" },
    { days: "Sunday", time: "Closed" },
  ],
  openingHours: "Mo-Fr 07:00-17:00",

  // ── Social ──
  social: {
    facebook: "https://facebook.com/example",
    instagram: "https://instagram.com/example",
    yelp: "",
  },

  // ── Navigation (multi-page) ──
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // ── Hero ──
  hero: {
    headline: "Remodels Built to Last, Done On Time",
    headlineHighlight: "Last",
    subheadline:
      "A licensed, insured local crew for kitchen and bath remodels, additions, and full renovations. Fixed quotes, clean sites, and a finish you'll be proud of.",
    badgeText: "Licensed & Insured • 15+ Years • Free Estimates",
    primaryCTA: { label: "Get a Free Estimate", href: "/contact" },
    secondaryCTA: { label: "View Services", href: "/services" },
    trustBadges: [
      { text: "Licensed & Insured" },
      { text: "500+ Projects Completed" },
      { text: "Workmanship Warranty" },
    ],
    bgImage: "/modern-new-interiror.jpg",
    videoUrl: "/construction-video.mp4",
  },

  // ── Services ──
  servicesHeading: "What We Build",
  servicesSubheading: "Quality work that's built to last, backed by warranty.",
  services: [
    {
      title: "Kitchen & Bath Remodels",
      desc: "Full kitchen and bathroom renovations — cabinetry, tile, countertops, plumbing, and lighting — managed start to finish by one accountable crew.",
      img: "/kitchen-renovation.jpg",
    },
    {
      title: "Additions & Renovations",
      desc: "Room additions, basement finishing, and whole-home renovations that add space and value while matching your home's character.",
      img: "/interior-renovation.jpg",
    },
    {
      title: "Decks, Siding & Exteriors",
      desc: "Decks, siding, windows, and exterior upgrades that boost curb appeal and stand up to the seasons.",
      img: "/interior-sealing.jpg",
    },
  ],

  // ── About ──
  about: {
    heading: "Family-Owned. Built on Referrals.",
    body: "For over 15 years, Ironwood Builders has helped homeowners remodel and expand the place they love most. We show up when we say we will, keep a clean job site, and stand behind our work with a written warranty. Most of our jobs come from referrals — and we work hard to keep it that way.",
    image: "/interior-renovation2.jpg",
    imageAlt: "Completed home interior renovation by Ironwood Builders",
    ctaLabel: "Book a Free Consultation",
  },

  // ── Stats ──
  stats: [
    { label: "Years in Business", value: "15+" },
    { label: "Projects Completed", value: "500+" },
    { label: "Average Rating", value: "4.9/5" },
    { label: "Warranty", value: "Up to 10 yrs" },
  ],

  // ── Process ──
  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Free Consultation", desc: "Tell us about your project. We visit, measure, and talk through ideas and budget." },
    { n: 2, title: "Fixed Quote", desc: "You get a clear, itemized quote and timeline — no vague estimates or surprise change orders." },
    { n: 3, title: "We Build It", desc: "One accountable crew handles the work, keeps the site clean, and updates you along the way." },
    { n: 4, title: "Walkthrough & Warranty", desc: "We do a final walkthrough together and back the work with a written warranty." },
  ],

  // ── Testimonials ──
  testimonialsHeading: "What Homeowners Say",
  testimonials: [
    { name: "The Harpers", text: "Our kitchen remodel finished on schedule and on budget. The crew was respectful and the finish work is flawless." },
    { name: "Dani R.", text: "They turned our unfinished basement into a real living space. Clear pricing and zero surprises." },
    { name: "Mark & Lena", text: "Added a primary suite that looks original to the house. Couldn't be happier with the craftsmanship." },
    { name: "Tom V.", text: "Honest, on time, and they cleaned up every single day. We've already referred two neighbors." },
  ],

  // ── FAQ ──
  faqHeading: "Frequently Asked Questions",
  faq: [
    { q: "Are you licensed and insured?", a: "Yes — we carry full general liability insurance and all required licensing. We're happy to share documentation before any work begins." },
    { q: "Do you offer free estimates?", a: "We do. We'll visit your home, talk through the project, and provide a detailed written quote at no cost." },
    { q: "Do you provide a warranty?", a: "Most projects include up to a 10-year workmanship warranty, plus manufacturer warranties on materials." },
    { q: "Which areas do you serve?", a: "We serve Brookhaven and the surrounding county. Call us to confirm we cover your neighborhood." },
  ],

  // ── Contact form ──
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA ──
  cta: {
    heading: "Ready to Start Your Project?",
    subheading: "Call us or send a message for a free, no-pressure estimate. We respond within one business day.",
  },

  // ── Footer ──
  footerTagline: "Remodels & additions done right — Brookhaven, PA",
  copyrightName: "Ironwood Builders LLC",

  // ── Embeds ──
  googleMapsEmbed: "",
  googleReviewsEmbed: "",

  // ── Schema ──
  schema: {
    type: "GeneralContractor",
    priceRange: "$$",
    areaServed: "Brookhaven, PA and surrounding county",
    image: "/modern-new-interiror.jpg",
  },

  // ── SEO / OG ──
  seo: {
    ogImage: "/modern-new-interiror.jpg",
  },

  // ── Analytics — to enable Google Analytics, change provider to "ga4" and
  //    paste your Measurement ID (format: G-XXXXXXXXXX). Also supports "plausible" and "umami". ──
  analytics: {
    provider: "none",
    siteId: "YOUR_ANALYTICS_ID",
  },

  // ── Booking (set provider + url to enable) ──
  booking: {
    provider: "none",
    url: "YOUR_BOOKING_URL",
    label: "Book a Consultation",
  },

  // ── Blog ──
  blog: {
    enabled: true,
    heading: "Remodeling Tips & Project Stories",
    subheading: "Practical advice for planning your next home project.",
  },

  // ── Legal ──
  legal: {
    jurisdiction: "the Commonwealth of Pennsylvania",
    lastUpdated: "2026-06-21",
    usesCookies: false,
  },
} satisfies SiteConfig;
