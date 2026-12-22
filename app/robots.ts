import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

/** Allow crawling of the marketing site; keep shared briefs and the studio out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/brief/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
