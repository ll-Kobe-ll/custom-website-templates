// ============================================================
// Shared SiteConfig contract for all sites built on @sites/kit
// ============================================================
// A site fills this out in src/lib/config.ts:
//   export const siteConfig = { ... } satisfies SiteConfig;
// The kit's components (SEO, Analytics, Booking, Blog, Legal…) read from it.

export interface NavLink { label: string; href: string; }
export interface CTA { label: string; href: string; }
export interface Hours { days: string; time: string; }

export interface SiteConfig {
  // ── Identity ──
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  /** Canonical production URL, no trailing slash. Used for SEO/sitemap/OG. */
  url: string;
  foundedYear?: number;

  // ── Contact ──
  phone: string;
  phoneHref: string;
  email: string;

  // ── Address ──
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    display: string;
  };

  // ── Hours ──
  hours: Hours[];
  /** Schema.org openingHours string, e.g. "Mo-Fr 08:00-17:00". */
  openingHours: string;

  // ── Social (leave "" to omit) ──
  social: {
    facebook?: string;
    instagram?: string;
    instagramHandle?: string;
    yelp?: string;
    [key: string]: string | undefined;
  };

  // ── Navigation ──
  navLinks: NavLink[];

  // ── Hero ──
  hero: {
    headline: string;
    headlineHighlight: string;
    subheadline: string;
    badgeText: string;
    primaryCTA: CTA;
    secondaryCTA: CTA;
    trustBadges: { text: string }[];
    bgImage: string;
    videoUrl?: string;
  };

  // ── Services ──
  servicesHeading: string;
  servicesSubheading: string;
  services: {
    title: string;
    desc: string;
    img: string;
    /** Optional: enables a /services/<slug> detail page. */
    slug?: string;
    /** Optional: longer body (markdown/HTML string) for the detail page. */
    body?: string;
    features?: string[];
  }[];

  // ── About ──
  about: {
    heading: string;
    body: string;
    image: string;
    imageAlt: string;
    ctaLabel: string;
    /** Optional: show an autoplaying video here instead of the image (image becomes the poster). */
    videoUrl?: string;
  };

  // ── Stats / Process / Testimonials / FAQ ──
  stats: { label: string; value: string }[];
  processHeading: string;
  processSteps: { n: number; title: string; desc: string }[];
  testimonialsHeading: string;
  testimonials: { name: string; text: string }[];
  faqHeading: string;
  faq: { q: string; a: string }[];

  // ── Contact form / CTA ──
  web3formsKey: string;
  turnstilesiteKey: string;
  cta: { heading: string; subheading: string };

  // ── Footer ──
  footerTagline: string;
  copyrightName: string;

  // ── Embeds ──
  googleMapsEmbed?: string;
  googleReviewsEmbed?: string;

  // ── Optional rich sections (used by some niches) ──
  galleryHeading?: string;
  gallerySubheading?: string;
  gallery?: { src: string; alt: string }[];
  serviceDetails?: { features: string[]; highlight: string }[];
  serviceSlugs?: string[];
  trustFeatures?: { label: string; sub: string }[];
  serviceAreaHeading?: string;
  serviceAreaBody?: string;
  serviceAreaCities?: string[];

  /** Optional pricing/plan tiers (memberships, packages, service tiers). */
  plansHeading?: string;
  plansSubheading?: string;
  plans?: {
    name: string;
    price: string;
    period?: string;
    desc?: string;
    features: string[];
    cta?: { label: string; href: string };
    featured?: boolean;
  }[];

  // ── Schema.org / JSON-LD ──
  schema: {
    type: string;
    priceRange: string;
    areaServed: string;
    image: string;
  };

  // ── NEW: SEO / Open Graph ──
  seo?: {
    /** Default OG/Twitter share image (1200×630). Defaults to schema.image. */
    ogImage?: string;
    twitter?: string; // @handle
  };

  // ── NEW: Analytics (snippet injected only if set) ──
  analytics?: {
    provider: "plausible" | "umami" | "ga4" | "none";
    /** Plausible/Umami: the site domain. GA4: the measurement ID (G-XXXX). */
    siteId?: string;
    /** Umami self-host: script src. Plausible custom: script src. */
    scriptSrc?: string;
  };

  // ── NEW: Booking / scheduling ──
  booking?: {
    provider: "cal" | "calendly" | "none";
    /** Full booking URL, e.g. https://cal.com/acme/intro */
    url?: string;
    label?: string;
  };

  // ── NEW: Blog ──
  blog?: {
    enabled: boolean;
    heading?: string;
    subheading?: string;
  };

  // ── NEW: Legal pages ──
  legal?: {
    /** Jurisdiction for the Terms governing-law line, e.g. "the State of Oregon". */
    jurisdiction?: string;
    /** ISO date the policies were last updated, e.g. "2026-06-21". */
    lastUpdated?: string;
    /** Set true if analytics/cookies are used (adds cookie language). */
    usesCookies?: boolean;
  };
}
