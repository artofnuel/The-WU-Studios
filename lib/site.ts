/**
 * Single source of truth for domain, contact details, navigation and package copy.
 * Safe to import from both Server and Client Components (no server-only APIs).
 *
 * Domain & email are NOT purchased yet (foundation §9.4). Everything below is a
 * placeholder until the real values are confirmed — update this file + env vars.
 */

export const site = {
  name: "The WU Studios",
  shortName: "WU Studios",
  mark: "WU",
  /** Sentence-case promise */
  tagline: "With Us is With You, every step of the way.",
  /** Short echo used in footer / email sign-offs */
  echo: "Every step of the way.",
  /** One-line pitch */
  pitch:
    "Websites, stores and digital foundations for startups, ecommerce sellers and small brands — from first idea to long after launch.",
  description:
    "The WU Studios (With Us) ideates, builds, manages and markets websites, stores and content for startups, ecommerce sellers and small brands. Ideation & consultation, web building & management, digital marketing & growth — request a quote.",

  /** Falls back to localhost until NEXT_PUBLIC_SITE_URL is set (see .env.example) */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  /** PLACEHOLDER until the domain is bought. `.example` is a reserved TLD — safe to ship in dev. */
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@wustudios.example",
    location: "Working worldwide",
    city: "Lagos, Nigeria", // confirm before launch
    timeZone: "Africa/Lagos", // confirm before launch
    availability: "Open for builds",
  },

  copyrightYear: 2026,

  /** Primary nav (foundation §6.1). Contact scrolls to the footer / contact block. */
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Process", href: "/process" },
    { label: "Studio", href: "/studio" },
    { label: "Contact", href: "/#contact" },
  ],

  navCta: { label: "Request a quote", href: "/start" },

  /** Social handles are not supplied yet — empty href renders an inert label. */
  socials: [
    { label: "Instagram", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "Behance", href: "" },
  ],

  /** Home hero ticker — the offer, not clients */
  ticker: [
    "Ideation & consultation",
    "Web building & management",
    "Digital marketing & growth",
    "Store builds",
    "Landing pages",
    "Email flows",
    "SEO",
    "Analytics",
  ],

  /** The three packages (v1.3 locked display treatment) */
  packages: [
    {
      number: "01",
      slug: "ideation",
      name: "Ideation & Consultation",
      display: ["IDEATION", "& CONSULTATION."],
      line: "Strategy, positioning, audit, roadmap.",
    },
    {
      number: "02",
      slug: "web",
      name: "Web Building & Management",
      display: ["WEB BUILDING", "& MANAGEMENT."],
      line: "Websites, stores, launches and ongoing care.",
    },
    {
      number: "03",
      slug: "marketing",
      name: "Digital Marketing & Growth",
      display: ["DIGITAL MARKETING", "& GROWTH."],
      line: "SEO, content, email, social, ads and analytics.",
    },
  ],
} as const;

export type SitePackage = (typeof site.packages)[number];

/** Main routes (used for sitemap + nav checks) */
export const routes = {
  home: "/",
  work: "/work",
  services: "/services",
  process: "/process",
  studio: "/studio",
  start: "/start",
  teardown: "/teardown",
  privacy: "/privacy",
} as const;
