import { defineQuery } from "next-sanity";

/** Shared image projection — alt text lives on the image field in Sanity. */
const imageProjection = `{
  "url": asset->url,
  "alt": alt,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
}`;

export const PROJECTS_QUERY = defineQuery(`*[_type == "project"] | order(order asc) {
  _id,
  title,
  "slug": slug.current,
  client,
  sector,
  type,
  "filter": filter,
  year,
  liveUrl,
  featured,
  order,
  tagline,
  summary,
  outcome,
  situation,
  constraint,
  changes[]{ title, copy },
  result,
  services,
  metrics[]{ value, label },
  permission,
  "testimonial": testimonial->{ quote, name, role, company, metric, permission },
  "cover": cover${imageProjection},
  "tall": tall${imageProjection},
  "before": before${imageProjection},
  "after": after${imageProjection},
  "gallery": gallery[]${imageProjection},
  "film": film.asset->url
}`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  client,
  sector,
  type,
  "filter": filter,
  year,
  liveUrl,
  featured,
  order,
  tagline,
  summary,
  outcome,
  situation,
  constraint,
  changes[]{ title, copy },
  result,
  services,
  metrics[]{ value, label },
  permission,
  "testimonial": testimonial->{ quote, name, role, company, metric, permission },
  "cover": cover${imageProjection},
  "tall": tall${imageProjection},
  "before": before${imageProjection},
  "after": after${imageProjection},
  "gallery": gallery[]${imageProjection},
  "film": film.asset->url
}`);

export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0]{
  email,
  availability,
  location,
  timeZone,
  instagram,
  linkedin,
  behance
}`);
