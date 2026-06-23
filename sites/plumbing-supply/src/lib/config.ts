// 👉 NEW HERE? Open README.md in this folder for step-by-step setup. You only ever edit the text between the "quotes".
import type { SiteConfig } from "@sites/kit/SiteConfig";

// ============================================================
// SITE CONFIG — the only file you edit for a new client
// Demo content is fictional. Swap images in /public, set the
// domain, fill real details, and the whole site updates.
// ============================================================

export const siteConfig = {
  // ── Business Identity ──
  name: "Keystone Pipe & Valve",
  legalName: "Keystone Pipe & Valve Co.",
  tagline: "Industrial pipe, valves & fittings — in stock and ready",
  description:
    "Industrial PVF distributor stocking pipe, valves, fittings, and flanges for contractors and facilities in Ashford and the Tri-County area. Counter pickup, will-call, and jobsite delivery.",
  url: "https://example.com",
  foundedYear: 1998,

  // ── Contact ──
  phone: "(555) 803-1140",
  phoneHref: "tel:+15558031140",
  email: "sales@example.com",

  // ── Address ──
  address: {
    street: "1450 Foundry Park Road",
    city: "Ashford",
    state: "OH",
    zip: "44000",
    display: "1450 Foundry Park Road, Ashford, OH 44000",
  },

  // ── Hours ──
  hours: [
    { days: "Mon–Fri", time: "7:00am–5:00pm" },
    { days: "Saturday", time: "8:00am–12:00pm" },
    { days: "Sunday", time: "Closed" },
  ],
  openingHours: "Mo-Fr 07:00-17:00 Sa 08:00-12:00",

  // ── Social ──
  social: { facebook: "", instagram: "", yelp: "" },

  // ── Navigation (multi-page) ──
  navLinks: [
    { label: "Products", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // ── Hero ──
  hero: {
    headline: "Industrial Pipe, Valves & Fittings — In Stock",
    headlineHighlight: "In Stock",
    subheadline:
      "A real PVF distributor with deep inventory and people who know the products. Counter service, will-call, and jobsite delivery for contractors and facilities.",
    badgeText: "Ashford • Tri-County • Jobsite Delivery",
    primaryCTA: { label: "Request a Quote", href: "/contact" },
    secondaryCTA: { label: "View Products", href: "/services" },
    trustBadges: [
      { text: "Deep In-House Inventory" },
      { text: "Will-Call & Delivery" },
      { text: "Contractor Pricing" },
    ],
    bgImage: "/placeholder-wide.svg",
    videoUrl: "",
  },

  // ── Products / Services ──
  servicesHeading: "What We Stock",
  servicesSubheading: "Carbon, stainless, and PVC lines for plumbing, mechanical, and industrial work — most of it on the shelf.",
  services: [
    {
      title: "Pipe",
      desc: "Carbon steel, stainless, copper, and PVC/CPVC in a full range of sizes and schedules — cut and threaded to spec at our counter.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Valves",
      desc: "Ball, gate, globe, check, and butterfly valves from trusted manufacturers, in bronze, iron, and stainless for water, gas, and process lines.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Fittings & Flanges",
      desc: "Threaded, socket-weld, butt-weld, grooved, and press fittings, plus flanges, gaskets, and bolt-up kits to finish the job.",
      img: "/placeholder-wide.svg",
    },
    {
      title: "Delivery & Will-Call",
      desc: "Order ahead for will-call pickup or schedule jobsite delivery. We stage your order so your crew isn't waiting at the counter.",
      img: "/placeholder-wide.svg",
    },
  ],

  // ── Service detail bullets (one per service) ──
  serviceDetails: [
    {
      features: [
        "Carbon steel — Sch 40 & 80, black & galvanized",
        "Stainless 304/316 pipe & tube",
        "Type L & M copper",
        "PVC, CPVC & poly pipe",
        "On-site cutting & threading",
        "Special orders sourced fast",
      ],
      highlight: "If we don't have it on the shelf, we'll usually have it next day.",
    },
    {
      features: [
        "Ball, gate, globe & check valves",
        "Butterfly & actuated valves",
        "Bronze, iron & stainless bodies",
        "Threaded, flanged & weld ends",
        "Gas-rated & process valves",
        "Repair parts & rebuild kits",
      ],
      highlight: "Real valve knowledge at the counter — not just a part number lookup.",
    },
    {
      features: [
        "Threaded & socket-weld fittings",
        "Butt-weld fittings & nipples",
        "Grooved & press systems",
        "Flanges, gaskets & bolt kits",
        "Unions, couplings & adapters",
        "Hangers, strut & support",
      ],
      highlight: "Everything to bolt up and hang the run, in one stop.",
    },
    {
      features: [
        "Will-call order staging",
        "Same-day jobsite delivery (local)",
        "Scheduled recurring deliveries",
        "Contractor account billing",
        "Material takeoff assistance",
        "After-hours pickup by arrangement",
      ],
      highlight: "We keep your crew on the job instead of in line.",
    },
  ],

  serviceSlugs: ["pipe", "valves", "fittings", "delivery"],

  // ── Gallery ──
  galleryHeading: "Inside the Warehouse",
  gallerySubheading: "Deep racks, organized bins, and a counter staffed by people who know the products.",
  gallery: [
    { src: "/placeholder-wide.svg", alt: "Pipe racks stocked by size and schedule" },
    { src: "/placeholder-wide.svg", alt: "Valve wall — bronze, iron, and stainless" },
    { src: "/placeholder-wide.svg", alt: "Fitting bins organized for fast pulls" },
    { src: "/placeholder-wide.svg", alt: "Will-call staging area" },
    { src: "/placeholder-wide.svg", alt: "Delivery truck loading at the dock" },
  ],

  // ── About ──
  about: {
    heading: "A Real Supply House, Run by People Who Know the Products",
    body: "Keystone Pipe & Valve has supplied contractors and facilities since 1998. We're not a big-box store — we're a stocking distributor with deep inventory and a counter staffed by people who've actually run pipe. Open an account, send a takeoff, and let us stage it so your crew stays productive.",
    image: "/placeholder-about.svg",
    imageAlt: "Keystone Pipe & Valve warehouse and counter",
    ctaLabel: "Open an Account",
  },

  // ── Stats ──
  stats: [
    { label: "Years in Business", value: "25" },
    { label: "SKUs Stocked", value: "12000" },
    { label: "Service Area", value: "Tri-County" },
    { label: "Same-Day Delivery", value: "Local" },
  ],

  // ── Process ──
  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Send Your Takeoff", desc: "Email a list or material takeoff, or just call the counter with what you need." },
    { n: 2, title: "We Quote & Confirm", desc: "You get pricing and availability fast, with substitutes flagged if something's on backorder." },
    { n: 3, title: "We Stage It", desc: "Your order is pulled and staged for will-call or loaded for delivery — no waiting at the counter." },
    { n: 4, title: "Pick Up or Delivered", desc: "Grab it at will-call or have it dropped at the jobsite. Account customers are billed monthly." },
  ],

  // ── Trust Bar ──
  trustFeatures: [
    { label: "Deep Inventory", sub: "12,000+ SKUs on the shelf" },
    { label: "Counter Expertise", sub: "Staff who know the products" },
    { label: "Contractor Accounts", sub: "Net terms & job billing" },
    { label: "Local Delivery", sub: "Same-day to the jobsite" },
  ],

  // ── Service Area ──
  serviceAreaCities: ["Ashford", "Millbrook", "Carverton", "Easton", "Highgate", "Fairview"],
  serviceAreaHeading: "Proudly Serving the Tri-County Area",
  serviceAreaBody:
    "We deliver throughout Ashford and the surrounding Tri-County area. If you run pipe in the region, we can get material to your jobsite.",

  // ── FAQ ──
  faqHeading: "Frequently Asked Questions",
  faq: [
    { q: "Do I need an account to buy?", a: "No — walk-ins and cash sales are welcome at the counter. Opening an account just adds net terms, job billing, and faster checkout." },
    { q: "Do you cut and thread pipe?", a: "Yes. We cut to length and thread at the counter, and we can prep grooved ends on request." },
    { q: "Can you deliver to my jobsite?", a: "Yes — we offer same-day local jobsite delivery and scheduled recurring drops. Call early for same-day." },
    { q: "What if something isn't in stock?", a: "We source special orders fast — often next day — and we'll flag substitutes so your job isn't held up." },
    { q: "Do you sell to the public or just contractors?", a: "Both. Contractors get account pricing, but anyone can buy at the counter." },
    { q: "What brands do you carry?", a: "We stock major, trusted PVF manufacturers across pipe, valves, and fittings. Ask the counter for specifics on a line." },
  ],

  // ── Contact Form ──
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA ──
  cta: {
    heading: "Need Material Fast?",
    subheading: "Send a takeoff, request a quote, or open an account. We'll get your order staged and ready.",
  },

  // ── Footer ──
  footerTagline: "Industrial pipe, valves & fittings — Ashford, OH",
  copyrightName: "Keystone Pipe & Valve Co.",

  // ── Google Maps Embed ──
  googleMapsEmbed: "",

  // ── Schema ──
  schema: {
    type: "HardwareStore",
    priceRange: "$$",
    areaServed: "Ashford, OH and the Tri-County area",
    image: "/placeholder-wide.svg",
  },

  // ── SEO / OG ──
  seo: { ogImage: "/placeholder-wide.svg" },

  // ── Analytics (set provider + siteId to enable) ──
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },

  // ── Booking / quote ──
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Request a Quote" },

  // ── Blog ──
  blog: { enabled: true, heading: "From the Counter", subheading: "Product know-how and tips for spec'ing and ordering material." },

  // ── Legal ──
  legal: { jurisdiction: "the State of Ohio", lastUpdated: "2026-06-21", usesCookies: false },
} satisfies SiteConfig;
