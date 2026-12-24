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
export const budgetOptions = ["< ₦1m / $5k", "₦1m–3m / $5–10k", "₦3m–8m / $10–25k", "25k+", "Not sure"] as const;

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
  budget: z.string().trim().max(80).optional().default(""),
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
  budget: string;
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
