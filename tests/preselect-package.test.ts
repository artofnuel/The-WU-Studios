import { describe, expect, it } from "vitest";

import { preselectPackage, type BriefPackage } from "@/lib/brief/schema";

describe("preselectPackage", () => {
  it.each(["ideation", "web", "marketing"] as const)("selects %s in an empty draft", (slug) => {
    expect(preselectPackage([], slug)).toEqual([slug]);
  });

  it("keeps other packages already in the draft", () => {
    expect(preselectPackage(["marketing"], "web")).toEqual(["web", "marketing"]);
  });

  it("never toggles a package off when applied twice", () => {
    const once = preselectPackage([], "web");
    expect(preselectPackage(once, "web")).toBe(once);
  });

  it.each(["full", "unsure"] as const)("replaces the exclusive choice %s", (slug) => {
    expect(preselectPackage([slug], "web")).toEqual(["web"]);
  });

  it.each([null, undefined, "", "full", "unsure", "WEB", "seo"])("ignores %j", (value) => {
    const draft: BriefPackage[] = ["ideation"];
    expect(preselectPackage(draft, value)).toBe(draft);
  });
});
