import { existsSync } from "node:fs";

import { beforeEach, describe, expect, it, vi } from "vitest";

const fetch = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock("@/lib/sanity/client", () => ({ sanityClient: { fetch } }));
vi.mock("@/lib/sanity/config", () => ({ hasSanityEnv: true }));

import { getProjects, getSiteSettings } from "@/lib/content";

beforeEach(() => fetch.mockReset());

describe("project images", () => {
  it("gives every seed project captures that exist on disk", async () => {
    fetch.mockResolvedValue([]);
    const projects = await getProjects();
    expect(projects).toHaveLength(6);
    for (const { cover, tall } of projects) {
      expect(existsSync(`public${cover?.url}`)).toBe(true);
      expect(existsSync(`public${tall?.url}`)).toBe(true);
    }
  });

  it("prefers Sanity images and fills only the gaps", async () => {
    const cover = { url: "https://cdn.sanity.io/images/x.png", alt: "From Sanity" };
    fetch.mockResolvedValue([
      { _id: "project-raum", title: "Raum", slug: "raum", cover, tall: { url: null } },
      { _id: "project-new", title: "New", slug: "new" },
    ]);
    const [raum, unknown] = await getProjects();
    expect(raum?.cover).toEqual(cover);
    expect(raum?.tall?.url).toBe("/img/work/raum/tall.png");
    expect(unknown?.cover).toBeNull();
  });
});

describe("getSiteSettings", () => {
  it("ignores a placeholder email from Sanity but keeps the other fields", async () => {
    fetch.mockResolvedValue({ email: "hello@wustudios.example", availability: "Booked" });
    expect(await getSiteSettings()).toMatchObject({
      email: "emmanuelinua.work@gmail.com",
      availability: "Booked",
    });
  });

  it("uses a real email from Sanity", async () => {
    fetch.mockResolvedValue({ email: "hi@wustudios.com" });
    expect((await getSiteSettings()).email).toBe("hi@wustudios.com");
  });
});
