import "server-only";

import { getBriefsWriteClient } from "@/lib/sanity/client";
import { hasSanityEnv } from "@/lib/sanity/config";

import {
  normalizeBudgetTier,
  normalizePackages,
  resolveCurrency,
  type BriefInput,
  type BriefRecord,
} from "./schema";

/** True when the private briefs dataset can be written from this deployment. */
export function isBriefStoreConfigured() {
  return hasSanityEnv && Boolean(process.env.SANITY_API_WRITE_TOKEN);
}

/** Store a new brief in the PRIVATE `briefs` dataset. Returns the generated id. */
export async function createBrief(
  id: string,
  input: BriefInput,
  meta: { userAgent?: string } = {},
): Promise<void> {
  const client = getBriefsWriteClient();
  await client.create({
    _id: `brief.${id}`,
    _type: "brief",
    briefId: id,
    name: input.name,
    email: input.email,
    business: input.business,
    website: input.website,
    projectType: input.projectType,
    packages: input.packages,
    timeline: input.timeline,
    budget: input.budget,
    budgetCurrency: input.budgetCurrency,
    goals: input.goals,
    status: "received",
    createdAt: new Date().toISOString(),
    userAgent: meta.userAgent?.slice(0, 300) ?? "",
  });
}

const BRIEF_PROJECTION = `{
  briefId, name, email, business, website, projectType, packages, package, timeline, budget, budgetCurrency, goals, status, createdAt
}`;

interface BriefDoc {
  briefId?: string | null;
  name?: string | null;
  email?: string | null;
  business?: string | null;
  website?: string | null;
  projectType?: string | null;
  /** Multi-select packages (current shape). */
  packages?: string[] | null;
  /** Legacy single-select package (pre-v1.4 briefs). */
  package?: string | null;
  timeline?: string | null;
  budget?: string | null;
  budgetCurrency?: string | null;
  goals?: string | null;
  status?: BriefRecord["status"] | null;
  createdAt?: string | null;
}

/** Read one brief (server-only; private dataset requires the token). */
export async function getBrief(id: string): Promise<BriefRecord | null> {
  if (!isBriefStoreConfigured()) return null;
  if (!/^wu-[a-z0-9]{3}-[a-z0-9]{6}$/.test(id)) return null;

  const client = getBriefsWriteClient();
  const doc = await client.fetch<BriefDoc | null>(
    `*[_type == "brief" && briefId == $id][0]${BRIEF_PROJECTION}`,
    { id },
  );
  if (!doc?.briefId) return null;

  return {
    id: doc.briefId,
    name: doc.name ?? "",
    email: doc.email ?? "",
    business: doc.business ?? "",
    website: doc.website ?? "",
    projectType: doc.projectType ?? "",
    packages: normalizePackages(
      doc.packages?.length ? doc.packages : doc.package ? [doc.package] : undefined,
    ),
    timeline: doc.timeline ?? "",
    budget: normalizeBudgetTier(doc.budget) || (doc.budget ?? ""),
    budgetCurrency: resolveCurrency(doc.budgetCurrency),
    goals: doc.goals ?? "",
    status: doc.status ?? "received",
    createdAt: doc.createdAt ?? "",
  };
}
