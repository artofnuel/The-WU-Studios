import { brief } from "./brief";
import { project } from "./project";
import { siteSettings } from "./siteSettings";
import { testimonial } from "./testimonial";

/**
 * Types mounted in the public Content workspace (`production` dataset).
 */
export const contentSchemaTypes = [project, testimonial, siteSettings];

/**
 * Types mounted in the private Briefs workspace (`briefs` dataset).
 * Briefs are written server-side by /api/brief; the Studio workspace lets
 * authenticated project members read them and move their status forward.
 */
export const briefSchemaTypes = [brief];

/**
 * Combined list for schema extraction / TypeGen tooling.
 */
export const schemaTypes = [...contentSchemaTypes, ...briefSchemaTypes];
