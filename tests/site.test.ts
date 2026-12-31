import { describe, expect, it } from "vitest";

import { resolveEmail, resolveSiteUrl } from "@/lib/site";

const LIVE = "https://wu-studios.vercel.app";
const LOCAL = "http://localhost:3000";
const INBOX = "emmanuelinua.work@gmail.com";

describe("resolveSiteUrl", () => {
  it.each([undefined, "", "  ", LOCAL, "http://localhost:3000/", "https://127.0.0.1", "localhost:3000"])(
    "uses the live URL in production for %j",
    (value) => expect(resolveSiteUrl(value, "production")).toBe(LIVE),
  );

  it("uses a real value, without its trailing slash", () => {
    expect(resolveSiteUrl("https://wustudios.com/", "production")).toBe("https://wustudios.com");
    expect(resolveSiteUrl("https://localhost.com", "production")).toBe("https://localhost.com");
  });

  it("allows localhost in development and defaults to it", () => {
    expect(resolveSiteUrl("http://localhost:3100", "development")).toBe("http://localhost:3100");
    expect(resolveSiteUrl("", "development")).toBe(LOCAL);
  });
});

describe("resolveEmail", () => {
  it.each([undefined, null, "", " ", "hello@wustudios.example", "Hi@WUStudios.EXAMPLE ", "WU <hello@wustudios.example>"])(
    "falls back for %j",
    (value) => expect(resolveEmail(value)).toBe(INBOX),
  );

  it("keeps a real address and honours a custom fallback", () => {
    expect(resolveEmail("hi@example.com")).toBe("hi@example.com");
    expect(resolveEmail("x@y.example", "studio@real.com")).toBe("studio@real.com");
  });
});
