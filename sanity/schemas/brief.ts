import { defineField, defineType } from "sanity";

/**
 * Brief submission — lives in the PRIVATE `briefs` dataset.
 * Written by /api/brief with a server token. The Briefs Studio workspace
 * reads it when an authenticated project member signs in; all fields except
 * `status` are read-only so the submitted brief can't be altered accidentally.
 * Contains PII: do not export or expose without a reason.
 */
export const brief = defineType({
  name: "brief",
  title: "Brief",
  type: "document",
  fields: [
    defineField({
      name: "briefId",
      title: "Brief ID",
      type: "string",
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "business", title: "Business / brand", type: "string", readOnly: true }),
    defineField({ name: "website", title: "Current website", type: "string", readOnly: true }),
    defineField({ name: "projectType", title: "Project type", type: "string", readOnly: true }),
    defineField({
      name: "packages",
      title: "Packages",
      type: "array",
      of: [{ type: "string" }],
      readOnly: true,
      description:
        "One or more packages. Core packages can be combined; “Full package” and “Not sure yet” are exclusive.",
      options: {
        list: [
          { title: "Ideation & Consultation", value: "ideation" },
          { title: "Web Building & Management", value: "web" },
          { title: "Digital Marketing & Growth", value: "marketing" },
          { title: "Full package — all three", value: "full" },
          { title: "Not sure yet", value: "unsure" },
        ],
      },
    }),
    defineField({
      name: "package",
      title: "Package (legacy — single select)",
      type: "string",
      hidden: true,
      readOnly: true,
    }),
    defineField({ name: "timeline", title: "Timeline", type: "string", readOnly: true }),
    defineField({
      name: "budget",
      title: "Budget range",
      type: "string",
      readOnly: true,
      description:
        "Canonical tier (labels are displayed in the visitor's selected currency). Legacy records may hold an older combined label.",
      options: {
        list: [
          { title: "Entry (under $5k / ₦3m / €5k)", value: "under" },
          { title: "$5k–$10k / ₦3m–₦8m / €5k–€10k", value: "5-10k" },
          { title: "$10k–$25k / ₦8m–₦20m / €10k–€25k", value: "10-25k" },
          { title: "$25k+ / ₦20m+ / €25k+", value: "25k-plus" },
          { title: "Not sure", value: "not-sure" },
        ],
      },
    }),
    defineField({
      name: "budgetCurrency",
      title: "Budget currency",
      type: "string",
      readOnly: true,
      description: "The currency shown when the visitor picked their budget range.",
      options: {
        list: [
          { title: "Naira (NGN)", value: "NGN" },
          { title: "Euro (EUR)", value: "EUR" },
          { title: "US Dollar (USD)", value: "USD" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "goals",
      title: "What are we building?",
      type: "text",
      rows: 5,
      readOnly: true,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      description: "Workflow status — the only field that can be changed here.",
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
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "createdAt",
      title: "Created at",
      type: "datetime",
      readOnly: true,
    }),
    defineField({
      name: "userAgent",
      title: "User agent",
      type: "string",
      readOnly: true,
    }),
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
