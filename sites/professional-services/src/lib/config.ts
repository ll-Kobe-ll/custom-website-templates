import type { SiteConfig } from "@sites/kit/SiteConfig";

export const siteConfig = {
  name: "Whitfield & Associates",
  legalName: "Whitfield & Associates PLLC",
  tagline: "Trusted counsel for what matters most",
  description:
    "A client-focused law firm serving individuals and small businesses in Ridgeway and the surrounding area. Estate planning, business law, real estate closings, and civil litigation.",
  url: "https://example.com",
  foundedYear: 2005,

  phone: "(555) 555-0160",
  phoneHref: "tel:+15555550160",
  email: "info@example.com",

  address: {
    street: "45 Courthouse Square, Suite 300",
    city: "Ridgeway",
    state: "VA",
    zip: "24000",
    display: "45 Courthouse Square #300, Ridgeway, VA 24000",
  },

  hours: [
    { days: "Mon–Fri", time: "8:30am–5:30pm" },
    { days: "Saturday", time: "By Appointment" },
    { days: "Sunday", time: "Closed" },
  ],
  openingHours: "Mo-Fr 08:30-17:30",

  social: { facebook: "", instagram: "", yelp: "" },

  navLinks: [
    { label: "Practice Areas", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    headline: "Clear Answers When It Matters Most",
    headlineHighlight: "Matters",
    subheadline:
      "Estate planning, business formation, real estate closings, and civil litigation — straightforward legal counsel from an experienced local firm.",
    badgeText: "Ridgeway • Free Initial Consultation • 20+ Years",
    primaryCTA: { label: "Schedule a Consultation", href: "/contact" },
    secondaryCTA: { label: "Practice Areas", href: "/services" },
    trustBadges: [
      { text: "Free Initial Consultation" },
      { text: "20+ Years Experience" },
      { text: "Locally Trusted" },
    ],
    bgImage: "/placeholder-wide.svg",
    videoUrl: "",
  },

  servicesHeading: "Practice Areas",
  servicesSubheading: "We focus on the areas of law that matter most to individuals and small businesses in our community.",
  services: [
    {
      title: "Estate Planning & Probate",
      desc: "Wills, trusts, powers of attorney, and probate administration — protecting your family and your legacy with a plan that actually works.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Business Law",
      desc: "Entity formation, contracts, partnership agreements, and ongoing counsel for small businesses that need a lawyer they can call.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Real Estate Closings",
      desc: "Residential and commercial closings, title review, and contract negotiation — making sure the deal goes smoothly from offer to keys.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Civil Litigation",
      desc: "Contract disputes, property disputes, and business disagreements — we work to resolve them efficiently, in or out of court.",
      img: "/placeholder-wide.svg",
    },
  ],

  serviceDetails: [
    {
      features: ["Last wills & testaments", "Revocable & irrevocable trusts", "Powers of attorney & healthcare directives", "Probate administration", "Estate & trust disputes", "Asset protection planning"],
      highlight: "A clear plan gives your family clarity and avoids costly court proceedings.",
    },
    {
      features: ["LLC & corporation formation", "Operating agreements & bylaws", "Commercial contracts & leases", "Partnership agreements", "Buy-sell agreements", "Ongoing outside counsel"],
      highlight: "Legal structure that protects you personally and positions your business to grow.",
    },
    {
      features: ["Residential purchase & sale closings", "Commercial real estate closings", "Title examination & insurance", "Contract review & negotiation", "Deed preparation & recording", "Seller/buyer representation"],
      highlight: "We make sure you understand what you're signing and that the deal protects you.",
    },
    {
      features: ["Breach of contract claims", "Property & boundary disputes", "Business partnership disputes", "Collections & judgment enforcement", "Mediation & arbitration", "Trial & appellate advocacy"],
      highlight: "Our goal is resolution — fast, fair, and with minimal disruption to your life or business.",
    },
  ],

  serviceSlugs: ["estate-planning", "business-law", "real-estate", "litigation"],

  about: {
    heading: "Straightforward Counsel from Attorneys Who Listen",
    body: "Whitfield & Associates has been a trusted part of the Ridgeway legal community since 2005. We're a small firm by choice — it means every client gets direct access to an experienced attorney, not a paralegal reading from a script. We explain the law in plain English and give you honest advice, even when it's not what you want to hear.",
    image: "/placeholder-about.svg",
    imageAlt: "Whitfield & Associates office building",
    ctaLabel: "Schedule a Consultation",
  },

  stats: [
    { label: "Years in Practice", value: "20+" },
    { label: "Clients Served", value: "2,000+" },
    { label: "Practice Areas", value: "4" },
    { label: "Google Rating", value: "5.0" },
  ],

  processHeading: "How We Work",
  processSteps: [
    { n: 1, title: "Free Consultation", desc: "Tell us about your situation. We'll explain your options and whether we're the right fit." },
    { n: 2, title: "Clear Plan & Fees", desc: "We outline the scope of work and fee structure upfront — no surprises, no hidden costs." },
    { n: 3, title: "Execute Together", desc: "We handle the legal work, keep you informed at every step, and are available when you have questions." },
    { n: 4, title: "Resolution & Beyond", desc: "We close the matter cleanly and remain available for follow-up questions or future needs." },
  ],

  trustFeatures: [
    { label: "Free First Meeting", sub: "No-obligation consultation" },
    { label: "Plain English", sub: "We explain, not confuse" },
    { label: "Direct Access", sub: "Talk to your attorney, not a queue" },
    { label: "Local & Established", sub: "Ridgeway since 2005" },
  ],

  testimonialsHeading: "Client Testimonials",
  testimonials: [
    { name: "Margaret C.", text: "They handled my mother's estate with compassion and efficiency. Every question was answered promptly and in language I could understand." },
    { name: "Tom & Lisa R.", text: "Set up our LLC and operating agreement in a week. Clear pricing, no surprises, and now we have a lawyer we trust." },
    { name: "James W.", text: "Helped us close on a commercial property with a tricky title issue. They caught things our bank missed." },
    { name: "Diane P.", text: "Resolved a contract dispute in mediation that another firm wanted to take to trial. Saved us thousands." },
  ],

  faqHeading: "Frequently Asked Questions",
  faq: [
    { q: "Is the initial consultation really free?", a: "Yes. We meet for up to 30 minutes at no cost. We'll discuss your situation and whether we can help." },
    { q: "How do you charge — hourly or flat fee?", a: "It depends on the matter. Estate planning and closings are typically flat fee. Litigation is usually hourly. We'll explain the structure before any engagement." },
    { q: "Do I need a will or a trust?", a: "It depends on your assets, family situation, and goals. We'll walk you through both options during your consultation and recommend what makes sense." },
    { q: "Can you help with an existing business dispute?", a: "Yes. We handle contract disputes, partnership disagreements, and other civil matters. The sooner we're involved, the more options we have." },
  ],

  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  cta: {
    heading: "Let's Discuss Your Situation",
    subheading: "Schedule a free, no-obligation consultation. We'll listen, explain your options, and give you honest advice.",
  },

  footerTagline: "Trusted legal counsel — Ridgeway, VA",
  copyrightName: "Whitfield & Associates PLLC",

  googleMapsEmbed: "",

  schema: {
    type: "LegalService",
    priceRange: "$$",
    areaServed: "Ridgeway, VA and surrounding area",
    image: "/placeholder-wide.svg",
  },

  seo: { ogImage: "/placeholder-wide.svg" },
  // Google Analytics: change provider to "ga4" and paste your Measurement ID (G-XXXXXXXXXX)
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Book a Consultation" },
  blog: { enabled: true, heading: "Legal Insights", subheading: "Plain-English articles on estate planning, business law, and protecting what you've built." },
  legal: { jurisdiction: "the Commonwealth of Virginia", lastUpdated: "2026-06-24", usesCookies: false },
} satisfies SiteConfig;
