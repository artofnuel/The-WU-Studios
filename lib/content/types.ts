export type ProjectType =
  | "Launch site"
  | "Platform"
  | "Personal brand"
  | "Nonprofit"
  | "Redesign"
  | "Store"
  | "SEO"
  | "Content";

export type ProjectFilter =
  | "platforms"
  | "personal-brands"
  | "nonprofits"
  | "websites"
  | "stores"
  | "redesigns"
  | "seo"
  | "content";

export const PROJECT_TYPES: ProjectType[] = [
  "Launch site",
  "Platform",
  "Personal brand",
  "Nonprofit",
  "Redesign",
  "Store",
  "SEO",
  "Content",
];

/** Launch filter chips (foundation §6.2 "The index": grows with the work) */
export const PROJECT_FILTERS: { value: ProjectFilter | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "platforms", label: "Platforms" },
  { value: "websites", label: "Websites" },
  { value: "stores", label: "Stores" },
  { value: "personal-brands", label: "Personal brands" },
  { value: "nonprofits", label: "Nonprofits" },
];

export interface ProjectImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  metric?: string;
  permission: boolean;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  client: string;
  sector: string;
  type: ProjectType;
  filter: ProjectFilter;
  year: string;
  liveUrl: string;
  /** Appears in the pinned reel if true (max 5; 3 at launch) */
  featured: boolean;
  order: number;
  tagline: string;
  summary: string;
  /** Case study: one-line outcome shown on the hero */
  outcome: string;
  /** Case study: the situation paragraph */
  situation: string;
  /** Case study: the constraint paragraph (optional) */
  constraint: string;
  /** Case study: 3–4 "What we changed" blocks */
  changes: { title: string; copy: string }[];
  /** Case study: plain-language result paragraph */
  result: string;
  services: string[];
  metrics: Metric[];
  /** Empty metrics render the ● LIVE chip. Never invent a figure. */
  cover: ProjectImage | null;
  tall: ProjectImage | null;
  before: ProjectImage | null;
  after: ProjectImage | null;
  gallery: ProjectImage[];
  film: string | null;
  testimonial: Testimonial | null;
  /** Flip to true only when written permission is in hand */
  permission: boolean;
}

export interface SiteSettings {
  email: string;
  availability: string;
  location: string;
  timeZone: string;
  instagram: string;
  linkedin: string;
  behance: string;
}
