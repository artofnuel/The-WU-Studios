import type { StructureResolver } from "sanity/structure";

const SINGLETONS = new Set(["siteSettings"]);

/** Content Studio desk: singletons first, then the public content types. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !SINGLETONS.has(item.getId() ?? "")),
    ]);

const BRIEF_STATUSES = [
  { title: "Received", value: "received" },
  { title: "Quoted", value: "quoted" },
  { title: "Booked", value: "booked" },
  { title: "Archived", value: "archived" },
] as const;

/** Briefs desk: newest first, with a shortcut per workflow status. */
export const briefsStructure: StructureResolver = (S) => {
  const ordering = [{ field: "createdAt", direction: "desc" as const }];

  return S.list()
    .title("Briefs")
    .items([
      S.listItem()
        .title("All briefs")
        .id("briefs.all")
        .child(
          S.documentTypeList("brief")
            .title("All briefs")
            .defaultOrdering(ordering),
        ),
      S.divider(),
      ...BRIEF_STATUSES.map(({ title, value }) =>
        S.listItem()
          .title(title)
          .id(`briefs.${value}`)
          .child(
            S.documentTypeList("brief")
              .title(title)
              .filter("_type == 'brief' && status == $status")
              .params({ status: value })
              .defaultOrdering(ordering),
          ),
      ),
    ]);
};
