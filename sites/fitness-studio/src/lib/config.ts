import type { SiteConfig } from "@sites/kit/SiteConfig";

export const siteConfig = {
  name: "Ironclad Fitness",
  legalName: "Ironclad Fitness LLC",
  tagline: "Strength starts here",
  description:
    "A modern fitness studio offering group classes, personal training, and open gym. Memberships with no contracts, real coaching, and a community that keeps you coming back.",
  url: "https://example.com",
  foundedYear: 2017,

  phone: "(555) 555-0140",
  phoneHref: "tel:+15555550140",
  email: "hello@example.com",

  address: {
    street: "800 Industrial Boulevard, Suite 4",
    city: "Graystone",
    state: "CO",
    zip: "80000",
    display: "800 Industrial Blvd #4, Graystone, CO 80000",
  },

  hours: [
    { days: "Mon–Fri", time: "5:00am–9:00pm" },
    { days: "Saturday", time: "7:00am–5:00pm" },
    { days: "Sunday", time: "8:00am–1:00pm" },
  ],
  openingHours: "Mo-Fr 05:00-21:00 Sa 07:00-17:00 Su 08:00-13:00",

  social: { facebook: "https://facebook.com/example", instagram: "https://instagram.com/example", yelp: "" },

  navLinks: [
    { label: "Programs", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    headline: "Train Hard. Recover Smarter. Repeat.",
    headlineHighlight: "Smarter",
    subheadline:
      "Group classes, personal training, and open gym — coached by real trainers in a warehouse gym built for results. First class is free.",
    badgeText: "No Contracts • First Class Free • Real Coaching",
    primaryCTA: { label: "Start Your Free Class", href: "/contact" },
    secondaryCTA: { label: "View Programs", href: "/services" },
    trustBadges: [
      { text: "No Long-Term Contracts" },
      { text: "Certified Trainers" },
      { text: "Open 7 Days" },
    ],
    bgImage: "/gym-interior.jpg",
    videoUrl: "/gym-treadmill.mp4",
  },

  servicesHeading: "Programs & Classes",
  servicesSubheading: "From high-intensity group sessions to one-on-one coaching — find the program that fits your goals.",
  services: [
    {
      title: "Group Fitness Classes",
      desc: "HIIT, strength circuits, kettlebells, and conditioning — led by a coach, scaled to every level. 45 minutes, no wasted time.",
      img: "/group-training.jpg",
    },
    {
      title: "Personal Training",
      desc: "One-on-one programming, form coaching, and accountability from a certified trainer. Packages start at 2x/week.",
      img: "/personal-trainer.jpg",
    },
    {
      title: "Open Gym & Recovery",
      desc: "Full access to racks, platforms, cardio, and a recovery zone with foam rollers and stretching space. Train on your schedule.",
      img: "/gym-training-recovery.jpg",
    },
  ],

  about: {
    heading: "Built for People Who Actually Train",
    body: "Ironclad started in 2017 in a warehouse with a few racks and a whiteboard. We're still coach-owned, still no-frills, and still focused on one thing: helping regular people get stronger. No mirrors, no gimmicks — just good coaching and a crew that shows up.",
    image: "/gym-equipment.jpg",
    imageAlt: "Inside Ironclad Fitness warehouse gym",
    videoUrl: "/gym-machines.mp4",
    ctaLabel: "Try a Free Class",
  },

  stats: [
    { label: "Members", value: "400+" },
    { label: "Classes / Week", value: "35" },
    { label: "Google Rating", value: "4.9" },
    { label: "Years Open", value: "8" },
  ],

  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Book a Free Class", desc: "Pick a class time online or walk in. No commitment, no credit card." },
    { n: 2, title: "Show Up & Train", desc: "A coach walks you through the workout, scales everything to your level." },
    { n: 3, title: "Pick a Membership", desc: "Choose unlimited classes, open gym, or personal training — month to month." },
    { n: 4, title: "Get Results", desc: "Consistent coaching, progressive programming, and a community that keeps you accountable." },
  ],

  testimonialsHeading: "Member Results",
  testimonials: [
    { name: "Jess M.", text: "I've tried every big-box gym in town. This is the first place I've stuck with for more than three months. The coaching makes the difference." },
    { name: "Derek T.", text: "Lost 30 lbs in 6 months without a crash diet. The trainers actually program for your goals, not just run you into the ground." },
    { name: "Priya K.", text: "The 6am crew is my favorite part of the day. I never thought I'd be a morning workout person, but here I am." },
    { name: "Carlos R.", text: "Came for the free class, stayed for the community. Best investment I make every month." },
  ],

  googleReviewsEmbed: "",

  // ── What's included (results / value band) ──
  trustFeatures: [
    { label: "Unlimited Classes", sub: "35+ sessions every week" },
    { label: "Free InBody Scan", sub: "Track real progress monthly" },
    { label: "Open Gym Access", sub: "Train on your own schedule" },
    { label: "Coaching Included", sub: "Every class, every rep" },
  ],

  // ── Membership tiers ──
  plansHeading: "Membership Options",
  plansSubheading: "No contracts. No sign-up fees. Cancel anytime. Pick what fits your goals.",
  plans: [
    {
      name: "Class Pass",
      price: "$15",
      period: "/ class",
      desc: "Drop in whenever you want — no commitment.",
      features: ["Any group class", "No commitment", "Mats & gear provided", "Free first class"],
      cta: { label: "Get Started", href: "/contact" },
    },
    {
      name: "Unlimited",
      price: "$129",
      period: "/ month",
      desc: "Our most popular plan — train as much as you want.",
      features: ["Unlimited group classes", "Open gym access", "Free monthly InBody scan", "Member events & community", "Bring-a-friend passes"],
      cta: { label: "Join Now", href: "/contact" },
      featured: true,
    },
    {
      name: "Personal Training",
      price: "$299",
      period: "/ month",
      desc: "1-on-1 coaching built around your goals.",
      features: ["8 private sessions / month", "Custom programming", "Nutrition guidance", "Unlimited group classes", "Priority scheduling"],
      cta: { label: "Book a Consult", href: "/contact" },
    },
  ],

  faqHeading: "Common Questions",
  faq: [
    { q: "Do I need to be in shape to start?", a: "No. Every workout is scaled by the coach. We have brand-new beginners and competitive athletes in the same class." },
    { q: "Is there a contract?", a: "No contracts. Memberships are month-to-month and you can cancel anytime with 30 days notice." },
    { q: "What should I bring to my first class?", a: "Water, athletic shoes, and a towel. We have everything else. Show up 10 minutes early so we can get you set up." },
    { q: "Do you offer personal training?", a: "Yes — 1-on-1 and small-group personal training with certified coaches. Packages start at 2 sessions per week." },
  ],

  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  cta: {
    heading: "Ready to Start?",
    subheading: "Your first class is free — no strings, no credit card. Just show up and train.",
  },

  footerTagline: "Strength starts here — Graystone, CO",
  copyrightName: "Ironclad Fitness LLC",

  googleMapsEmbed: "",

  schema: {
    type: "HealthClub",
    priceRange: "$$",
    areaServed: "Graystone, CO and surrounding area",
    image: "/gym-interior.jpg",
  },

  seo: { ogImage: "/gym-interior.jpg" },
  // Google Analytics: change provider to "ga4" and paste your Measurement ID (G-XXXXXXXXXX)
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Book a Class" },
  blog: { enabled: true, heading: "Training Tips", subheading: "Practical advice on training, nutrition, and recovery from our coaching team." },
  legal: { jurisdiction: "the State of Colorado", lastUpdated: "2026-06-24", usesCookies: false },
} satisfies SiteConfig;
