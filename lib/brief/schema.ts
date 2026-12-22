import { z } from "zod";

/** Package slugs shared with Sanity (`brief.package`) and the draft store. */
export const briefPackageValues = ["ideation", "web", "marketing", "unsure"] as const;
export type BriefPackage = (typeof briefPackageValues)[number];

export const packageLabels: Record<BriefPackage, string> = {
  ideation: "Ideation & Consultation",
  web: "Web Building & Management",
  marketing: "Digital Marketing & Growth",
  unsure: "Not sure yet",
};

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
  package: z.enum(briefPackageValues).optional().default("unsure"),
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
    package: z.enum(briefPackageValues, "Pick a package — or “Not sure yet”."),
    timeline: briefSchema.shape.timeline,
  }),
  briefSchema.pick({ website: true, budget: true, goals: true }),
] as const;

export type BriefStepField = "name" | "email" | "business" | "package" | "timeline" | "website" | "budget" | "goals";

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
  package: BriefPackage;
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
