import { defineField, defineType } from "sanity";

/**
 * Brief submission — lives in the PRIVATE `briefs` dataset.
 * Written only by /api/brief with a server token; never read from the browser.
 * Contains PII: do not export or expose without a reason.
 */
export const brief = defineType({
  name: "brief",
  title: "Brief",
  type: "document",
  readOnly: true,
  fields: [
    defineField({ name: "briefId", title: "Brief ID", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "email", title: "Email", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "business", title: "Business / brand", type: "string" }),
    defineField({ name: "website", title: "Current website", type: "string" }),
    defineField({ name: "projectType", title: "Project type", type: "string" }),
    defineField({
      name: "package",
      title: "Package",
      type: "string",
      options: {
        list: [
          { title: "Ideation & Consultation", value: "ideation" },
          { title: "Web Building & Management", value: "web" },
          { title: "Digital Marketing & Growth", value: "marketing" },
          { title: "Not sure yet", value: "unsure" },
        ],
      },
    }),
    defineField({ name: "timeline", title: "Timeline", type: "string" }),
    defineField({ name: "budget", title: "Budget range", type: "string" }),
    defineField({
      name: "goals",
      title: "What are we building?",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Received", value: "received" },
          { title: "Quoted", value: "quoted" },
          { title: "Booked", value: "booked" },
          { title: "Archived", value: "archived" },
        ],
        layout: "radio",
      },
      initialValue: "received",
    }),
    defineField({ name: "createdAt", title: "Created at", type: "datetime" }),
    defineField({ name: "userAgent", title: "User agent", type: "string", readOnly: true }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "newest",
      by: [{ field: "createdAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "briefId", description: "status" },
  },
});
