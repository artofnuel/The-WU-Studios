import { defineField, defineType } from "sanity";

/** Singleton — contact, availability and socials (foundation §6.10 + §9.4). */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "Contact email",
      description: "Placeholder until the domain is purchased.",
      type: "email",
    }),
    defineField({
      name: "availability",
      title: "Availability chip",
      type: "string",
      initialValue: "Open for builds",
    }),
    defineField({
      name: "location",
      title: "Location line",
      type: "string",
      placeholder: "Working worldwide",
    }),
    defineField({
      name: "timeZone",
      title: "Studio time zone",
      description: "IANA name, e.g. Africa/Lagos. Drives the STUDIO 14:22 clock.",
      type: "string",
      initialValue: "Africa/Lagos",
    }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
    defineField({ name: "behance", title: "Behance URL", type: "url" }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});
