import { z } from "zod";

/** Package slugs shared with Sanity (`brief.packages`) and the draft store. */
export const briefPackageValues = ["ideation", "web", "marketing", "full", "unsure"] as const;
export type BriefPackage = (typeof briefPackageValues)[number];

export const packageLabels: Record<BriefPackage, string> = {
  ideation: "Ideation & Consultation",
  web: "Web Building & Management",
  marketing: "Digital Marketing & Growth",
  full: "Full package — all three",
  unsure: "Not sure yet",
};

/** Package slugs that can be combined (everything except "full" / "unsure"). */
const CORE_PACKAGES = ["ideation", "web", "marketing"] as const;

/**
 * Toggle a package in a multi-select list.
 *  - core packages combine freely
 *  - "full" and "unsure" are exclusive (picking one clears the rest)
 */
export function togglePackage(current: readonly BriefPackage[], value: BriefPackage): BriefPackage[] {
  if (value === "full" || value === "unsure") {
    return current.length === 1 && current[0] === value ? [] : [value];
  }
  const withoutExclusive = current.filter((item) => item === "ideation" || item === "web" || item === "marketing");
  const next = withoutExclusive.includes(value)
    ? withoutExclusive.filter((item) => item !== value)
    : [...withoutExclusive, value];
  return CORE_PACKAGES.filter((slug) => next.includes(slug));
}

/**
 * Add the package named in `/start?package=` to a draft. Unlike togglePackage it never
 * removes one that is already picked, so it is safe to apply more than once.
 */
export function preselectPackage(
  current: readonly BriefPackage[],
  value: string | null | undefined,
): readonly BriefPackage[] {
  const slug = CORE_PACKAGES.find((item) => item === value);
  return !slug || current.includes(slug) ? current : togglePackage(current, slug);
}

/** Clean a raw package list: dedupe, enforce exclusivity, default to "unsure". */
export function normalizePackages(values: readonly string[] | null | undefined): BriefPackage[] {
  const raw = new Set(values ?? []);
  if (raw.has("full")) return ["full"];
  if (raw.has("unsure") && !CORE_PACKAGES.some((slug) => raw.has(slug))) return ["unsure"];
  const core = CORE_PACKAGES.filter((slug) => raw.has(slug));
  return core.length ? [...core] : ["unsure"];
}

/** Human-readable summary: "Web Building & Management + Digital Marketing & Growth". */
export function formatPackages(packages: readonly BriefPackage[] | null | undefined): string {
  return normalizePackages(packages).map((value) => packageLabels[value]).join(" + ");
}

export const projectTypeOptions = [
  "New website",
  "Redesign",
  "Online store",
  "SEO",
  "Content",
  "Retainer",
] as const;

export const timelineOptions = ["ASAP", "1–3 months", "3–6 months", "Just exploring"] as const;

/* -------------------------------------------------------------------------- */
/* Budget & currency                                                          */
/* -------------------------------------------------------------------------- */

export const currencyValues = ["NGN", "EUR", "USD"] as const;
export type Currency = (typeof currencyValues)[number];

export const currencyMeta: Record<Currency, { symbol: string; label: string }> = {
  NGN: { symbol: "₦", label: "Naira" },
  EUR: { symbol: "€", label: "Euro" },
  USD: { symbol: "$", label: "US Dollar" },
};

/** Canonical budget tiers — stored in briefs, displayed in one currency at a time. */
export const budgetTierValues = ["under", "5-10k", "10-25k", "25k-plus", "not-sure"] as const;
export type BudgetTier = (typeof budgetTierValues)[number];

export const budgetLabels: Record<Currency, Record<BudgetTier, string>> = {
  NGN: {
    under: "Under ₦3m",
    "5-10k": "₦3m–₦8m",
    "10-25k": "₦8m–₦20m",
    "25k-plus": "₦20m+",
    "not-sure": "Not sure",
  },
  EUR: {
    under: "Under €5k",
    "5-10k": "€5k–€10k",
    "10-25k": "€10k–€25k",
    "25k-plus": "€25k+",
    "not-sure": "Not sure",
  },
  USD: {
    under: "Under $5k",
    "5-10k": "$5k–$10k",
    "10-25k": "$10k–$25k",
    "25k-plus": "$25k+",
    "not-sure": "Not sure",
  },
};

/** Legacy combined labels (pre-currency display) → canonical tier. */
const LEGACY_BUDGET_TIERS: Record<string, BudgetTier> = {
  "< ₦1m / $5k": "under",
  "₦1m–3m / $5–10k": "5-10k",
  "₦3m–8m / $10–25k": "10-25k",
  "25k+": "25k-plus",
  "Not sure": "not-sure",
};

export function isCurrency(value: unknown): value is Currency {
  return typeof value === "string" && (currencyValues as readonly string[]).includes(value);
}

export function resolveCurrency(value: unknown): Currency {
  return isCurrency(value) ? value : "USD";
}

export function isBudgetTier(value: unknown): value is BudgetTier {
  return typeof value === "string" && (budgetTierValues as readonly string[]).includes(value);
}

/** Accept current tier slugs and the legacy combined labels. */
export function normalizeBudgetTier(value: string | null | undefined): BudgetTier | "" {
  if (!value) return "";
  const trimmed = value.trim();
  if (isBudgetTier(trimmed)) return trimmed;
  return LEGACY_BUDGET_TIERS[trimmed] ?? "";
}

/** Human-readable budget in one currency; unknown legacy strings pass through. */
export function formatBudget(
  value: string | null | undefined,
  currency: Currency | string | null | undefined = "USD",
): string {
  if (!value) return "";
  const tier = normalizeBudgetTier(value);
  if (!tier) return value;
  return budgetLabels[resolveCurrency(currency)][tier];
}

/** Eurozone members plus euro-using microstates / territories. */
const EUR_COUNTRIES = new Set([
  "AD",
  "AT",
  "BE",
  "CY",
  "DE",
  "EE",
  "ES",
  "FI",
  "FR",
  "GR",
  "HR",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MC",
  "ME",
  "MT",
  "NL",
  "PT",
  "SI",
  "SK",
  "SM",
  "VA",
  "XK",
]);

/** Country (ISO 3166-1 alpha-2) → currency: Nigeria ₦, eurozone €, everywhere else $. */
export function currencyFromCountry(country: string | null | undefined): Currency {
  const code = country?.trim().toUpperCase();
  if (!code) return "USD";
  if (code === "NG") return "NGN";
  if (EUR_COUNTRIES.has(code)) return "EUR";
  return "USD";
}

const NGN_TIMEZONES = new Set(["Africa/Lagos"]);
const EUR_TIMEZONES = new Set([
  "Europe/Amsterdam",
  "Europe/Andorra",
  "Europe/Athens",
  "Europe/Berlin",
  "Europe/Bratislava",
  "Europe/Brussels",
  "Europe/Bucharest",
  "Europe/Dublin",
  "Europe/Helsinki",
  "Europe/Lisbon",
  "Europe/Ljubljana",
  "Europe/Luxembourg",
  "Europe/Madrid",
  "Europe/Malta",
  "Europe/Monaco",
  "Europe/Paris",
  "Europe/Podgorica",
  "Europe/Pristina",
  "Europe/Riga",
  "Europe/Rome",
  "Europe/San_Marino",
  "Europe/Tallinn",
  "Europe/Vatican",
  "Europe/Vienna",
  "Europe/Vilnius",
  "Europe/Zagreb",
  "Asia/Famagusta",
  "Asia/Nicosia",
]);

/** Extract a two-letter region from tags like "en-NG" or "pt_BR". */
export function regionFromLocale(locale: string | null | undefined): string {
  if (!locale) return "";
  const region = locale.trim().split(/[-_]/)[1] ?? "";
  return /^[A-Za-z]{2}$/.test(region) ? region.toUpperCase() : "";
}

/**
 * Browser fallback when the platform geo header is unavailable (local dev,
 * adblockers): prefer the time zone, then the locale region, then USD.
 */
export function currencyFromClientHints(hints: {
  timeZone?: string | null;
  locale?: string | null;
}): Currency {
  const timeZone = hints.timeZone ?? "";
  if (NGN_TIMEZONES.has(timeZone)) return "NGN";
  if (EUR_TIMEZONES.has(timeZone)) return "EUR";
  const region = regionFromLocale(hints.locale);
  if (region === "NG") return "NGN";
  if (region && EUR_COUNTRIES.has(region)) return "EUR";
  return "USD";
}

/** Loose URL check: empty, http(s)://… or a bare domain like lovenvows.com */
const websiteField = z
  .string()
  .trim()
  .max(200, "That website address is too long.")
  .refine(
    (value) =>
      value === "" ||
      /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(value) ||
      /^[^\s.]+\.[^\s]{2,}$/i.test(value),
    "That doesn't look like a web address.",
  );

export const briefSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell us your name.")
    .max(80, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("That email doesn't look right."))
    .pipe(z.string().max(160)),
  business: z.string().trim().max(120, "That business name is too long.").optional().default(""),
  website: websiteField.optional().default(""),
  projectType: z.string().trim().max(80).optional().default(""),
  /** Multi-select: any of ideation / web / marketing, or "full", or "unsure". */
  packages: z
    .array(z.enum(briefPackageValues))
    .max(briefPackageValues.length)
    .optional()
    .default([])
    .transform((values) => normalizePackages(values)),
  timeline: z.string().trim().max(80).optional().default(""),
  /** Canonical budget tier — labels are rendered in the chosen currency. */
  budget: z
    .union([z.enum(budgetTierValues), z.literal("")])
    .optional()
    .default(""),
  /** The currency the visitor saw when choosing the budget tier. */
  budgetCurrency: z.enum(currencyValues).optional().default("USD"),
  goals: z
    .string()
    .trim()
    .min(10, "Tell us a little about what you need (at least 10 characters).")
    .max(4000, "Please keep it under 4,000 characters."),
  /** Honeypot — real users never see or fill this field. */
  company_website: z.string().max(0, "Spam detected.").optional().default(""),
});

export type BriefInput = z.infer<typeof briefSchema>;

/** Per-step validation shared by the /start form (client-safe, no server imports). */
export const briefStepSchemas = [
  briefSchema.pick({ name: true, email: true, business: true }),
  z.object({
    packages: z
      .array(z.enum(briefPackageValues))
      .min(1, "Pick at least one package — or “Not sure yet”.")
      .max(briefPackageValues.length),
    timeline: briefSchema.shape.timeline,
  }),
  briefSchema.pick({ website: true, budget: true, goals: true }),
] as const;

export type BriefStepField =
  | "name"
  | "email"
  | "business"
  | "packages"
  | "timeline"
  | "website"
  | "budget"
  | "goals";

export const briefSteps = [
  { id: "you", label: "You", hint: "Who we're talking to" },
  { id: "project", label: "Project", hint: "What you're after" },
  { id: "scope", label: "Scope", hint: "What it needs to do" },
  { id: "send", label: "Send", hint: "Review and send" },
] as const;

/** Publicly shareable view of a brief (no user agent, no internal notes). */
export interface BriefRecord {
  id: string;
  name: string;
  email: string;
  business: string;
  website: string;
  projectType: string;
  packages: BriefPackage[];
  timeline: string;
  /** Canonical tier slug (or a legacy raw label on old briefs). */
  budget: string;
  /** Currency shown when the brief was submitted (defaults to USD for legacy records). */
  budgetCurrency: Currency;
  goals: string;
  status: "received" | "quoted" | "booked" | "archived";
  createdAt: string;
}

export const STATUS_LABELS: Record<BriefRecord["status"], string> = {
  received: "Received",
  quoted: "Quoted",
  booked: "Booked",
  archived: "Archived",
};
