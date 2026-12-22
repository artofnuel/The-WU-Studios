import { site } from "@/lib/site";
import type { Project } from "@/lib/content/types";
import type { ServicePackage } from "@/lib/services";

/**
 * Render a JSON-LD block. Escapes `<` so the payload can never close the
 * script tag early.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Site-wide Organization schema. */
export function organizationSchema() {
  const sameAs = site.socials.map((social) => social.href).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    slogan: site.tagline,
    description: site.description,
    email: site.contact.email,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Site-wide WebSite schema (home page). */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

/** Service schema with the three packages as an OfferCatalog (/services). */
export function serviceSchema(packages: ServicePackage[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/services#service`,
    name: "Web design, web development and digital marketing",
    serviceType: "Web design, web development, ecommerce and digital marketing",
    description: site.pitch,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Place", name: "Worldwide" },
    url: `${site.url}/services`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${site.shortName} packages`,
      itemListElement: packages.map((pkg) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pkg.name,
          description: pkg.forWhom,
          url: `${site.url}/services#${pkg.slug}`,
        },
      })),
    },
  };
}

/** CreativeWork schema for a case study (/work/[slug]). */
export function caseSchema(project: Project) {
  const url = `${site.url}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case`,
    name: `${project.title} — ${project.type} for ${project.client}`,
    headline: project.tagline,
    description: project.outcome || project.summary,
    url,
    mainEntityOfPage: url,
    image: `${site.url}/og/${project.slug}.jpg`,
    creator: { "@id": `${site.url}/#organization` },
    about: project.client,
    genre: project.type,
    keywords: [project.type, project.sector, project.filter.replace("-", " "), "web design", "web development"]
      .filter(Boolean)
      .join(", "),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
}

/** BreadcrumbList schema from ordered { name, path } items. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

/** FAQPage schema from question/answer pairs rendered on the page. */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
