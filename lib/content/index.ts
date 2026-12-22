import { cacheLife, cacheTag } from "next/cache";

import { sanityClient } from "@/lib/sanity/client";
import { hasSanityEnv } from "@/lib/sanity/config";
import { PROJECTS_QUERY, SITE_SETTINGS_QUERY } from "@/lib/sanity/queries";

import seed from "./seed.json";
import type {
  Metric,
  Project,
  ProjectFilter,
  ProjectImage,
  ProjectType,
  SiteSettings,
  Testimonial,
} from "./types";

/** Cache tag shared by every Sanity-backed read; revalidated by /api/revalidate */
export const SANITY_CACHE_TAG = "sanity";

/** Shape returned by PROJECTS_QUERY before mapping */
interface SanityProjectDoc {
  _id: string;
  title: string;
  slug: string | null;
  client: string | null;
  sector: string | null;
  type: ProjectType | null;
  filter: ProjectFilter | null;
  year: string | null;
  liveUrl: string | null;
  featured: boolean | null;
  order: number | null;
  tagline: string | null;
  summary: string | null;
  outcome: string | null;
  situation: string | null;
  constraint: string | null;
  changes: { title: string; copy: string }[] | null;
  result: string | null;
  services: string[] | null;
  metrics: Metric[] | null;
  permission: boolean | null;
  testimonial: Testimonial | null;
  cover: ProjectImage | null;
  tall: ProjectImage | null;
  before: ProjectImage | null;
  after: ProjectImage | null;
  gallery: (ProjectImage | null)[] | null;
  film: string | null;
}

const seedProjects: Project[] = (
  seed.projects as unknown as Omit<
    Project,
    "cover" | "tall" | "before" | "after" | "gallery" | "film" | "testimonial"
  >[]
).map((project) => ({
  ...project,
  cover: null,
  tall: null,
  before: null,
  after: null,
  gallery: [],
  film: null,
  testimonial: null,
}));

const seedSettings: SiteSettings = seed.siteSettings;

function imageOrNull(image: ProjectImage | null | undefined): ProjectImage | null {
  return image?.url ? image : null;
}

function mapSanityProject(doc: SanityProjectDoc): Project {
  return {
    _id: doc._id,
    title: doc.title,
    slug: doc.slug ?? doc._id.replace(/^project-/, ""),
    client: doc.client ?? doc.title,
    sector: doc.sector ?? "",
    type: doc.type ?? "Launch site",
    filter: doc.filter ?? "websites",
    year: doc.year ?? "",
    liveUrl: doc.liveUrl ?? "",
    featured: Boolean(doc.featured),
    order: doc.order ?? 999,
    tagline: doc.tagline ?? "",
    summary: doc.summary ?? "",
    outcome: doc.outcome ?? "",
    situation: doc.situation ?? "",
    constraint: doc.constraint ?? "",
    changes: doc.changes ?? [],
    result: doc.result ?? "",
    services: doc.services ?? [],
    metrics: doc.metrics ?? [],
    cover: imageOrNull(doc.cover),
    tall: imageOrNull(doc.tall),
    before: imageOrNull(doc.before),
    after: imageOrNull(doc.after),
    gallery: (doc.gallery ?? []).filter((img): img is ProjectImage => Boolean(img?.url)),
    film: doc.film ?? null,
    testimonial: doc.testimonial?.quote ? doc.testimonial : null,
    permission: Boolean(doc.permission),
  };
}

/**
 * All builds, ordered for the reel/index. Reads Sanity when configured; falls back
 * to the typed seed (the 3 supplied works) so the site always builds and renders.
 */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(SANITY_CACHE_TAG);
  cacheLife("hours");

  if (!hasSanityEnv) return seedProjects;

  try {
    const docs = await sanityClient.fetch<SanityProjectDoc[]>(PROJECTS_QUERY);
    if (!docs?.length) return seedProjects;
    return docs.map(mapSanityProject).sort((a, b) => a.order - b.order);
  } catch (error) {
    console.warn("[content] Sanity projects fetch failed — using seed data.", error);
    return seedProjects;
  }
}

/** Projects that appear in the pinned reel (max 5; 3 at launch). */
export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((project) => project.featured).slice(0, 5);
}

export async function getProject(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

/** Site-wide settings (email, availability, socials). Sanity overrides seed. */
export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag(SANITY_CACHE_TAG);
  cacheLife("hours");

  if (!hasSanityEnv) return seedSettings;

  try {
    const doc = await sanityClient.fetch<Partial<SiteSettings> | null>(SITE_SETTINGS_QUERY);
    if (!doc) return seedSettings;
    return {
      ...seedSettings,
      ...Object.fromEntries(
        Object.entries(doc).filter(([, value]) => value !== null && value !== undefined && value !== ""),
      ),
    };
  } catch (error) {
    console.warn("[content] Sanity site settings fetch failed — using seed data.", error);
    return seedSettings;
  }
}

export type { Project, ProjectFilter, ProjectImage, ProjectType, SiteSettings, Testimonial };
