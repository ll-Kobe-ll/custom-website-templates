import type { SiteConfig } from "@sites/kit/SiteConfig";

export const siteConfig = {
  name: "Harmon Realty Group",
  legalName: "Harmon Realty Group LLC",
  tagline: "Your home, our expertise",
  description:
    "A full-service real estate team helping buyers and sellers in the greater Eastgate area. Market knowledge, honest guidance, and results that speak for themselves.",
  url: "https://example.com",
  foundedYear: 2012,

  phone: "(555) 555-0150",
  phoneHref: "tel:+15555550150",
  email: "hello@example.com",

  address: {
    street: "310 Market Street, Suite 200",
    city: "Eastgate",
    state: "NC",
    zip: "27000",
    display: "310 Market Street #200, Eastgate, NC 27000",
  },

  hours: [
    { days: "Mon–Fri", time: "9:00am–6:00pm" },
    { days: "Saturday", time: "10:00am–4:00pm" },
    { days: "Sunday", time: "By Appointment" },
  ],
  openingHours: "Mo-Fr 09:00-18:00 Sa 10:00-16:00",

  social: { facebook: "https://facebook.com/example", instagram: "https://instagram.com/example", yelp: "" },

  navLinks: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    headline: "Find Your Next Home in Eastgate",
    headlineHighlight: "Home",
    subheadline:
      "Whether you're buying your first home, selling to move up, or investing in rental property — we know the Eastgate market and we'll guide you every step.",
    badgeText: "Eastgate • Lake Hills • Briarwood • Maplewood",
    primaryCTA: { label: "Schedule a Consultation", href: "/contact" },
    secondaryCTA: { label: "View Listings", href: "/services" },
    trustBadges: [
      { text: "300+ Homes Sold" },
      { text: "Top-Rated on Google" },
      { text: "Free Market Analysis" },
    ],
    bgImage: "/suburban-homes.jpg",
    videoUrl: "/agent-walking.mp4",
  },

  servicesHeading: "How We Help",
  servicesSubheading: "Full-service real estate for buyers, sellers, and investors — backed by local market knowledge.",
  services: [
    {
      title: "Buying a Home",
      desc: "From first showing to closing day — we help you find the right property, negotiate the best price, and handle every detail so you can focus on moving in.",
      img: "/checking-out-house.jpg",
    },
    {
      title: "Selling Your Home",
      desc: "Professional staging advice, professional photography, strategic pricing, and aggressive marketing to get your home sold fast and for top dollar.",
      img: "/house-sold.jpg",
    },
    {
      title: "Investment Properties",
      desc: "Market analysis, rental yield projections, and deal sourcing for investors looking to build wealth through Eastgate real estate.",
      img: "/house-sold2.jpg",
    },
    {
      title: "Free Market Analysis",
      desc: "Wondering what your home is worth? We provide a complimentary, data-driven market analysis — no obligation, no pressure.",
      img: "/suburban-homes2.jpg",
    },
  ],

  galleryHeading: "Recent Sales",
  gallerySubheading: "A selection of homes we've recently helped clients buy and sell in the Eastgate area.",
  gallery: [
    { src: "/suburban-homes.jpg", alt: "Recently sold home in Lake Hills" },
    { src: "/suburban-homes2.jpg", alt: "New listing in Briarwood" },
    { src: "/house-sold.jpg", alt: "Sold above asking in Maplewood" },
    { src: "/house-sold2.jpg", alt: "Investment property in downtown Eastgate" },
    { src: "/checking-out-house.jpg", alt: "First-time buyer home in Eastgate" },
  ],

  about: {
    heading: "Local Agents. Real Results.",
    body: "Harmon Realty Group has been helping families buy and sell homes in Eastgate since 2012. We're not a franchise — we're a small team that lives here, knows every neighborhood, and treats every client like a neighbor. Over 300 homes closed and counting.",
    image: "/house-keys.jpg",
    imageAlt: "Keys handed over at a successful home closing",
    videoUrl: "/agent-selling.mp4",
    ctaLabel: "Meet the Team",
  },

  stats: [
    { label: "Homes Sold", value: "300+" },
    { label: "Avg Days on Market", value: "18" },
    { label: "Google Rating", value: "4.9" },
    { label: "Years in Eastgate", value: "12" },
  ],

  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Free Consultation", desc: "Tell us your goals — buying, selling, or investing. We'll lay out a plan tailored to you." },
    { n: 2, title: "Market Strategy", desc: "We analyze the market, price strategically, and find opportunities others miss." },
    { n: 3, title: "Execute & Negotiate", desc: "Showings, offers, inspections, and negotiations — we handle it all and keep you informed." },
    { n: 4, title: "Close & Celebrate", desc: "We manage the closing process and hand you the keys. Then we celebrate." },
  ],

  trustFeatures: [
    { label: "Local Expertise", sub: "We live and work in Eastgate" },
    { label: "300+ Closings", sub: "Proven track record" },
    { label: "No Pressure", sub: "Honest guidance, always" },
    { label: "Free CMA", sub: "Know your home's value" },
  ],

  serviceAreaCities: ["Eastgate", "Lake Hills", "Briarwood", "Maplewood", "Cedar Ridge", "Fairview"],
  serviceAreaHeading: "Neighborhoods We Know Best",
  serviceAreaBody:
    "We specialize in the greater Eastgate area — from the historic streets of downtown to the family neighborhoods of Lake Hills and Briarwood.",

  testimonialsHeading: "Client Stories",
  testimonials: [
    { name: "The Nguyens", text: "They found us a home in our dream neighborhood within three weeks. The whole process was smooth and transparent." },
    { name: "David P.", text: "Sold my house for $22K over asking. Their staging advice and marketing strategy made all the difference." },
    { name: "Rachel & Sam", text: "First-time buyers and we had no idea what to expect. They walked us through everything and made it feel easy." },
    { name: "Marcus L.", text: "Bought two investment properties through them. They understand the numbers and always find solid deals." },
  ],

  faqHeading: "Frequently Asked Questions",
  faq: [
    { q: "How much does it cost to work with you?", a: "Buyers pay nothing — our commission is paid by the seller. Sellers pay a standard commission at closing, which we'll explain upfront." },
    { q: "How long does it take to sell a home?", a: "Our average is 18 days on market, but it depends on pricing, condition, and the market. We'll give you a realistic timeline during our consultation." },
    { q: "Do you help with first-time buyers?", a: "Absolutely. A large part of our business is helping first-time buyers navigate financing, inspections, and closing." },
    { q: "What's a CMA and is it really free?", a: "A Comparative Market Analysis tells you what your home is worth based on recent sales. Yes, it's completely free and comes with zero obligation." },
  ],

  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  cta: {
    heading: "Ready to Make a Move?",
    subheading: "Whether you're buying, selling, or just curious what your home is worth — let's talk. No pressure, just honest advice.",
  },

  footerTagline: "Your home, our expertise — Eastgate, NC",
  copyrightName: "Harmon Realty Group LLC",

  googleMapsEmbed: "",

  schema: {
    type: "RealEstateAgent",
    priceRange: "$$",
    areaServed: "Eastgate, NC and surrounding neighborhoods",
    image: "/suburban-homes.jpg",
  },

  seo: { ogImage: "/suburban-homes.jpg" },
  // Google Analytics: change provider to "ga4" and paste your Measurement ID (G-XXXXXXXXXX)
  analytics: { provider: "none", siteId: "YOUR_ANALYTICS_ID" },
  booking: { provider: "none", url: "YOUR_BOOKING_URL", label: "Schedule a Call" },
  blog: { enabled: true, heading: "Market Insights", subheading: "Local market updates, buying tips, and selling strategies from the Harmon Realty team." },
  legal: { jurisdiction: "the State of North Carolina", lastUpdated: "2026-06-24", usesCookies: false },
} satisfies SiteConfig;
