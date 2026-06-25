// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client
// Demo content is fictional. Swap images in /public, set the
// domain, fill real details, and the whole site updates.
// ============================================================

export const siteConfig = {
  // ── Business Identity ──────────────────────────────────────
  name: "Lumen Hair Studio",
  legalName: "Lumen Hair Studio LLC",
  tagline: "Modern cuts, color, and care",
  description:
    "A boutique hair studio specializing in precision cuts, dimensional color, and balayage. Friendly stylists, relaxed vibe, and a look that fits your life.",
  url: "https://example.com",

  // ── Contact ────────────────────────────────────────────────
  phone: "(555) 555-0130",
  phoneHref: "tel:+15555550130",
  email: "hello@example.com",

  // ── Address ────────────────────────────────────────────────
  address: {
    street: "240 Birch Avenue, Suite 5",
    city: "Westfield",
    state: "NC",
    zip: "27000",
    display: "240 Birch Avenue, Suite 5, Westfield, NC 27000",
  },

  // ── Hours ──────────────────────────────────────────────────
  hours: [
    { days: "Tue–Fri", time: "9am–7pm" },
    { days: "Saturday", time: "9am–5pm" },
    { days: "Sun–Mon", time: "Closed" },
  ],
  // Schema.org format used in JSON-LD
  openingHours: "Tu-Fr 09:00-19:00 Sa 09:00-17:00",

  // ── Social ─────────────────────────────────────────────────
  // Leave as "" to omit from schema sameAs array
  social: {
    facebook: "",
    instagram: "https://instagram.com/example",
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
    headline: "Hair That Feels Like You",
    headlineHighlight: "You",
    subheadline:
      "Precision cuts, lived-in color, and balayage from stylists who actually listen. Walk out feeling like the best version of yourself.",
    badgeText: "Cuts • Color • Balayage • Treatments",
    primaryCTA: { label: "Book an Appointment", href: "/contact" },
    secondaryCTA: { label: "View Services", href: "/services" },
    trustBadges: [
      { text: "Expert Stylists" },
      { text: "Easy Online Booking" },
      { text: "Free Consultations" },
    ],
    bgImage: "/salon-interior2.jpg",
    videoUrl: "/salon-video.mp4",
  },

  // ── Services ───────────────────────────────────────────────
  servicesHeading: "Services & Pricing",
  servicesSubheading: "Every service starts with a consultation so we get your look exactly right.",
  services: [
    {
      title: "Cuts & Styling — from $45",
      desc: "Precision cuts for all hair types, blowouts, and special-occasion styling. Includes a wash, consultation, and finish.",
      img: "/hair-trim.jpg",
    },
    {
      title: "Color & Balayage — from $95",
      desc: "Dimensional color, lived-in balayage, root touch-ups, and gloss treatments using gentle, high-quality color lines.",
      img: "/hair-coloring.jpg",
    },
    {
      title: "Treatments & Extensions — from $60",
      desc: "Bond-building repair, deep-conditioning treatments, smoothing services, and hand-tied extensions for length and volume.",
      img: "/hair-wash.jpg",
    },
  ],

  // ── Lookbook / Gallery ─────────────────────────────────────
  galleryHeading: "The Lookbook",
  gallerySubheading: "A glimpse of recent cuts, color, and transformations from our chairs.",
  gallery: [
    { src: "/hair-coloring.jpg", alt: "Dimensional color work" },
    { src: "/hair-trim.jpg", alt: "Precision cut and style" },
    { src: "/hair-wash.jpg", alt: "Wash and conditioning treatment" },
    { src: "/hair-trim2.jpg", alt: "Fresh cut and finish" },
    { src: "/hair-wash2.jpg", alt: "Smoothing and gloss treatment" },
    { src: "/salon-interior2.jpg", alt: "Inside the studio" },
  ],

  // ── About Section ──────────────────────────────────────────
  about: {
    heading: "A Studio Built Around You",
    body: "Lumen Hair Studio is a small, independent team that cares more about how you feel than chasing trends. We take the time to understand your hair, your routine, and your goals — then create a look that's easy to keep up at home. No pressure, no judgment, just great hair.",
    image: "/salon-interior.jpg",
    videoUrl: "/haircut-video.mp4",
    imageAlt: "Stylist finishing a client's color at a modern salon station",
    ctaLabel: "Book an Appointment",
  },

  // ── Stats ──────────────────────────────────────────────────
  stats: [
    { label: "Years Styling", value: "9+" },
    { label: "Happy Clients", value: "2,000+" },
    { label: "Stylists", value: "5" },
    { label: "Average Rating", value: "4.9/5" },
  ],

  // ── Process Section ────────────────────────────────────────
  processHeading: "What to Expect",
  processSteps: [
    { n: 1, title: "Book", desc: "Reserve online or call. New here? Start with a free consultation." },
    { n: 2, title: "Consult", desc: "We talk through your goals, hair history, and what's realistic to maintain." },
    { n: 3, title: "Transform", desc: "Relax while your stylist creates a fresh, tailored look." },
    { n: 4, title: "Maintain", desc: "Leave with styling tips and a plan to keep your look fresh between visits." },
  ],

  // ── Testimonials ───────────────────────────────────────────
  testimonialsHeading: "Loved by Our Clients",
  testimonials: [
    { name: "Hannah K.", text: "Best balayage I've ever had. She listened to exactly what I wanted and it grows out beautifully." },
    { name: "Tessa M.", text: "Finally a stylist who gets curly hair. My cut has never looked better and it's so easy to style now." },
    { name: "Jordan P.", text: "Relaxed, friendly, and zero pressure. I actually look forward to my appointments." },
    { name: "Renee D.", text: "The color correction they did was magic. I trust this team completely." },
  ],

  // ── Google Reviews Embed ───────────────────────────────────
  // Paste a reviews-widget embed here. Leave "" to show the carousel above.
  googleReviewsEmbed: "",

  // ── FAQ ────────────────────────────────────────────────────
  faqHeading: "Before Your Visit",
  faq: [
    { q: "Do I need a consultation first?", a: "For any major color or extension service, yes — consultations are free and help us give you an accurate quote and plan." },
    { q: "How do I book?", a: "Book online anytime or give us a call during business hours. We'll confirm by text." },
    { q: "What's your cancellation policy?", a: "We ask for 24 hours' notice so we can offer the slot to someone else. Late cancellations may incur a fee." },
    { q: "What products do you use?", a: "We use gentle, professional-grade color and care lines, and we're happy to recommend products for your hair type." },
  ],

  // ── Contact Form ───────────────────────────────────────────
  // Get your free access key at https://web3forms.com
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  // Get your site key at https://www.cloudflare.com/products/turnstile/
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA / Contact Section ──────────────────────────────────
  cta: {
    heading: "Ready for a Fresh Look?",
    subheading: "Book online, ask a question, or request a free consultation. We'll get right back to you.",
  },

  // ── Footer ─────────────────────────────────────────────────
  footerTagline: "Modern cuts, color, and care — Westfield, NC",
  copyrightName: "Lumen Hair Studio LLC",

  // ── Google Maps Embed ──────────────────────────────────────
  // Paste the full iframe embed from Google Maps → Share → Embed a map.
  // Leave as "" to hide the map from the footer.
  googleMapsEmbed: "",

  // ── Schema.org / JSON-LD ───────────────────────────────────
  schema: {
    type: "HairSalon",
    priceRange: "$$",
    areaServed: "Westfield, NC",
    image: "/salon-interior.jpg",
  },

  // ── SEO / OG ──
  seo: { ogImage: "/salon-interior.jpg" },

  // ── Analytics — to enable Google Analytics, change provider to "ga4" and
  //    paste your Measurement ID (format: G-XXXXXXXXXX). Also supports "plausible" and "umami". ──
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },

  // ── Booking (set provider + url to enable online booking) ──
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Book an Appointment" },

  // ── Blog ──
  blog: { enabled: true, heading: "Hair Tips & Studio News", subheading: "Care advice, color trends, and what's new at the studio." },

  // ── Legal ──
  legal: { jurisdiction: "the State of North Carolina", lastUpdated: "2026-06-21", usesCookies: false },
} satisfies SiteConfig;
