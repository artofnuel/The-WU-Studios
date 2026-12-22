import type { MetadataRoute } from "next";

import { getProjects } from "@/lib/content";
import { routes, site } from "@/lib/site";

/**
 * XML sitemap — static routes + every live case study.
 * /start, /teardown and /privacy are indexable; shared brief links are noindex
 * (they live under /brief/[id] and are deliberately excluded here).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: routes.home, priority: 1, changeFrequency: "weekly" },
    { path: routes.work, priority: 0.9, changeFrequency: "monthly" },
    { path: routes.services, priority: 0.85, changeFrequency: "monthly" },
    { path: routes.process, priority: 0.7, changeFrequency: "monthly" },
    { path: routes.studio, priority: 0.7, changeFrequency: "monthly" },
    { path: routes.start, priority: 0.8, changeFrequency: "monthly" },
    { path: routes.teardown, priority: 0.8, changeFrequency: "monthly" },
    { path: routes.privacy, priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((entry) => ({
      url: `${site.url}${entry.path === "/" ? "" : entry.path}`,
      lastModified: now,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    })),
    ...projects.map((project) => ({
      url: `${site.url}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
