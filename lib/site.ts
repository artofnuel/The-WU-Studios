/**
 * Single source of truth for domain, contact details, navigation and package copy.
 * Safe to import from both Server and Client Components (no server-only APIs).
 *
 * No custom domain or mailbox yet (foundation §9.4): the site lives on its Vercel URL
 * and enquiries go to a personal inbox. When that changes, set NEXT_PUBLIC_SITE_URL and
 * NEXT_PUBLIC_CONTACT_EMAIL, or update the defaults here.
 */

import type { Currency } from "@/lib/brief/schema";

const PRODUCTION_URL = "https://wu-studios.vercel.app";
const DEVELOPMENT_URL = "http://localhost:3000";
const DEFAULT_EMAIL = "emmanuelinua.work@gmail.com";

/** Public origin without a trailing slash. A localhost value never survives a production build. */
export function resolveSiteUrl(value: string | undefined, nodeEnv: string | undefined): string {
  const url = value?.trim().replace(/\/+$/, "") ?? "";
  const production = nodeEnv === "production";
  const local = /^(https?:\/\/)?(localhost|127\.0\.0\.1)(:|\/|$)/i.test(url);
  if (url && !(production && local)) return url;
  return production ? PRODUCTION_URL : DEVELOPMENT_URL;
}

/** The address, or `fallback` when it is empty or on the reserved `.example` TLD. */
export function resolveEmail(value: string | null | undefined, fallback: string = DEFAULT_EMAIL): string {
  const email = value?.trim() ?? "";
  return email && !/\.example>?$/i.test(email) ? email : fallback;
}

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
    "The WU Studios (With Us) ideates, builds, manages and markets websites, stores and content for startups, ecommerce sellers and small brands. Ideation & consultation, web building & management, digital marketing & growth. Start with a free teardown.",

  /** NEXT_PUBLIC_* must be referenced literally so they are inlined into client bundles. */
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, process.env.NODE_ENV),

  contact: {
    email: resolveEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    location: "Working worldwide",
    city: "Lagos, Nigeria", // confirm before launch
    timeZone: "Africa/Lagos", // confirm before launch
    availability: "Open for builds",
    /** Digits with country code. Empty = no WhatsApp link anywhere. */
    whatsapp: "2347046435005" as string,
    /** Full https:// link. Empty = no booking link anywhere (paused for now). */
    bookingUrl: "" as string,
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

  /** Main action everywhere; the short label is for the desktop nav bar. */
  navCta: { label: "Get a free teardown", shortLabel: "Free teardown", href: "/teardown" },
  quoteCta: { label: "Request a quote", href: "/start" },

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

/** wa.me link, or null when no number is set. */
export function whatsappHref(value: string = site.contact.whatsapp): string | null {
  const digits = value.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

/** Booking link, or null unless it is a full https:// address. */
export function bookingHref(value: string = site.contact.bookingUrl): string | null {
  const url = value.trim();
  return url.startsWith("https://") ? url : null;
}

interface PackagePrice {
  NGN: string;
  /** Shown to everyone outside Nigeria, euro visitors included. */
  USD: string;
}

/**
 * Starting prices: the only place to edit them. Shown on the homepage cards and /services.
 * Hand-set round numbers; never converted from one currency to the other.
 */
export const fromPrices: Record<
  SitePackage["slug"],
  { price: PackagePrice; note: string; extra?: PackagePrice; extraNote?: string }
> = {
  ideation: {
    price: { NGN: "From ₦200,000", USD: "From $300" },
    note: "Covers one 90-minute session, a short competitor check, a sitemap and scope, and a written roadmap. Logo and brand basics are quoted separately.",
  },
  web: {
    price: { NGN: "From ₦300,000", USD: "From $1,200" },
    note: "Covers up to 3 pages with an enquiry form, launch SEO and analytics. You supply the copy and images. Domain, paid hosting and paid plugins are extra.",
    extra: {
      NGN: "Online stores from ₦1,200,000 · Management from ₦75,000/month",
      USD: "Online stores from $2,000 · Management from $100/month",
    },
    extraNote:
      "Stores: up to about 20 products. Migration and email flows are quoted separately. Management has a 3-month minimum.",
  },
  marketing: {
    price: { NGN: "Monthly, quoted to scope", USD: "Monthly, quoted to scope" },
    note: "3-month minimum.",
  },
};

/** Price lines for one package in the visitor's currency. */
export function fromPrice(slug: SitePackage["slug"], currency: Currency) {
  const key = currency === "NGN" ? "NGN" : "USD";
  const { price, extra } = fromPrices[slug];
  return { price: price[key], extra: extra?.[key] ?? null };
}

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
