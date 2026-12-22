import { brief } from "./brief";
import { project } from "./project";
import { siteSettings } from "./siteSettings";
import { testimonial } from "./testimonial";

/**
 * Types mounted in the browser Studio (`production` dataset).
 * `brief` is included so the schema is shareable with the private `briefs`
 * dataset (written server-side by /api/brief) and so TypeGen knows about it.
 */
export const schemaTypes = [project, testimonial, siteSettings, brief];
