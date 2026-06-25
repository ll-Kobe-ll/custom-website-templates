// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client
// Demo content is fictional. Swap images in /public, set the
// domain, fill real details, and the whole site updates.
// ============================================================

export const siteConfig = {
  // ── Business Identity ──────────────────────────────────────
  name: "Brightleaf Family Dental",
  legalName: "Brightleaf Family Dental PLLC",
  tagline: "Gentle, modern dentistry for the whole family",
  description:
    "A welcoming family and cosmetic dental practice offering cleanings, fillings, whitening, and same-day emergency care. New patients welcome — most insurance accepted.",
  url: "https://example.com",

  // ── Contact ────────────────────────────────────────────────
  phone: "(555) 555-0138",
  phoneHref: "tel:+15555550138",
  email: "hello@example.com",

  // ── Address ────────────────────────────────────────────────
  address: {
    street: "902 Lakeview Drive, Suite 110",
    city: "Cedar Park",
    state: "TX",
    zip: "78600",
    display: "902 Lakeview Drive, Suite 110, Cedar Park, TX 78600",
  },

  // ── Hours ──────────────────────────────────────────────────
  hours: [
    { days: "Mon–Thu", time: "8am–5pm" },
    { days: "Friday", time: "8am–2pm" },
    { days: "Sat–Sun", time: "Closed" },
  ],
  // Schema.org format used in JSON-LD
  openingHours: "Mo-Th 08:00-17:00 Fr 08:00-14:00",

  // ── Social ─────────────────────────────────────────────────
  // Leave as "" to omit from schema sameAs array
  social: {
    facebook: "https://facebook.com/example",
    instagram: "",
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
    // headlineHighlight word is colored with the accent color
    headline: "A Healthier Smile Starts Here",
    headlineHighlight: "Healthier",
    subheadline:
      "Comfortable, judgment-free care for every age — from routine cleanings to cosmetic dentistry and same-day emergencies. New patients always welcome.",
    badgeText: "New Patients Welcome • Most Insurance Accepted",
    primaryCTA: { label: "Book an Appointment", href: "/contact" },
    secondaryCTA: { label: "Our Services", href: "/services" },
    trustBadges: [
      { text: "Gentle, Anxiety-Friendly Care" },
      { text: "Same-Day Emergencies" },
      { text: "Most Insurance Accepted" },
    ],
    bgImage: "/dental-xray.jpg",
    videoUrl: "/white-teeth.mp4",
  },

  // ── Services ───────────────────────────────────────────────
  servicesHeading: "Our Services",
  servicesSubheading: "Comprehensive care under one roof, so your whole family can be seen in one place.",
  services: [
    {
      title: "Preventive & Family Care",
      desc: "Routine cleanings, exams, digital X-rays, sealants, and kids' dentistry to keep every smile healthy for the long run.",
      img: "/teeth-cleaning.jpg",
    },
    {
      title: "Cosmetic & Restorative",
      desc: "Professional whitening, veneers, tooth-colored fillings, crowns, and clear aligners to restore function and confidence.",
      img: "/teeth-checkup.jpg",
    },
    {
      title: "Emergency Dental Care",
      desc: "Toothaches, chips, and lost crowns happen. We reserve same-day appointments to get you out of pain quickly.",
      img: "/teeth-cleaning2.jpg",
    },
  ],

  // ── About Section ──────────────────────────────────────────
  about: {
    heading: "Dentistry That Actually Feels Comfortable",
    body: "At Brightleaf Family Dental, we've built a practice around comfort, honesty, and education. We explain your options in plain language, never push unnecessary treatment, and take extra care with nervous patients. From toddlers to grandparents, our team makes going to the dentist something you don't have to dread.",
    image: "/dental-work.jpg",
    videoUrl: "/dental-repair.mp4",
    imageAlt: "Friendly dentist talking with a patient in a bright modern office",
    ctaLabel: "Book an Appointment",
  },

  // ── Stats ──────────────────────────────────────────────────
  stats: [
    { label: "Years Caring for Smiles", value: "15+" },
    { label: "Patients Served", value: "8,000+" },
    { label: "Average Rating", value: "4.9/5" },
    { label: "Same-Day Emergencies", value: "Yes" },
  ],

  // ── Process Section ────────────────────────────────────────
  processHeading: "Your First Visit",
  processSteps: [
    { n: 1, title: "Book Online", desc: "Request a time that works for you — new-patient paperwork is sent ahead so check-in is quick." },
    { n: 2, title: "Meet the Team", desc: "We review your history, take digital X-rays, and get to know your goals and concerns." },
    { n: 3, title: "Personalized Plan", desc: "You'll get a clear, no-pressure treatment plan with costs and insurance details up front." },
    { n: 4, title: "Ongoing Care", desc: "We set up easy recall reminders so your family stays on track with check-ups." },
  ],

  // ── Testimonials ───────────────────────────────────────────
  testimonialsHeading: "What Our Patients Say",
  testimonials: [
    { name: "Karen S.", text: "I used to dread the dentist. This team is so gentle and kind that my whole family switched over." },
    { name: "Andre W.", text: "They got me in same-day for a cracked tooth and had me out of pain in an hour. Lifesavers." },
    { name: "Maria L.", text: "They explained everything clearly and never tried to upsell me. My kids actually like coming here." },
    { name: "Greg T.", text: "Clean, modern office and a friendly staff. Whitening results were better than I expected." },
  ],

  // ── Google Reviews Embed ───────────────────────────────────
  // Paste a reviews-widget embed here. Leave "" to show the carousel above.
  googleReviewsEmbed: "",

  // ── FAQ ────────────────────────────────────────────────────
  faqHeading: "Patient FAQ",
  faq: [
    { q: "Are you accepting new patients?", a: "Yes! We're always welcoming new patients of all ages. Book online or give us a call to get started." },
    { q: "What insurance do you accept?", a: "We accept most major PPO dental plans and offer affordable membership and financing options for patients without insurance." },
    { q: "Do you see children?", a: "Absolutely. We're a family practice and love treating kids — we focus on making early visits positive and stress-free." },
    { q: "What if I have a dental emergency?", a: "Call us as early as you can. We hold same-day slots for emergencies like severe pain, swelling, or a broken tooth." },
  ],

  // ── Contact Form ───────────────────────────────────────────
  // Get your free access key at https://web3forms.com
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  // Get your site key at https://www.cloudflare.com/products/turnstile/
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA / Contact Section ──────────────────────────────────
  cta: {
    heading: "Ready to Book Your Visit?",
    subheading: "Request an appointment, ask about insurance, or tell us about an emergency. We'll respond quickly.",
  },

  // ── Footer ─────────────────────────────────────────────────
  footerTagline: "Gentle family & cosmetic dentistry — Cedar Park, TX",
  copyrightName: "Brightleaf Family Dental PLLC",

  // ── Google Maps Embed ──────────────────────────────────────
  // Paste the full iframe embed from Google Maps → Share → Embed a map.
  // Leave as "" to hide the map from the footer.
  googleMapsEmbed: "",

  // ── Schema.org / JSON-LD ───────────────────────────────────
  schema: {
    type: "Dentist",
    priceRange: "$$",
    areaServed: "Cedar Park, TX",
    image: "/dental-work.jpg",
  },

  // ── SEO / OG ──
  seo: { ogImage: "/dental-work.jpg" },

  // ── Analytics — to enable Google Analytics, change provider to "ga4" and
  //    paste your Measurement ID (format: G-XXXXXXXXXX). Also supports "plausible" and "umami". ──
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },

  // ── Booking (set provider + url to enable online booking) ──
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Book an Appointment" },

  // ── Blog ──
  blog: { enabled: true, heading: "Dental Health Tips", subheading: "Friendly advice for keeping your whole family's smiles healthy." },

  // ── Legal ──
  legal: { jurisdiction: "the State of Texas", lastUpdated: "2026-06-21", usesCookies: false },
} satisfies SiteConfig;
