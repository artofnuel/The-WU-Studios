import { describe, expect, it } from "vitest";

import {
  bookingHref,
  fromPrice,
  fromPrices,
  resolveEmail,
  resolveSiteUrl,
  site,
  whatsappHref,
} from "@/lib/site";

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

describe("whatsappHref", () => {
  it("links to the studio number", () => {
    expect(whatsappHref()).toBe("https://wa.me/2347046435005");
  });

  it("strips everything but digits, and is null when nothing is left", () => {
    expect(whatsappHref("+234 704-643 5005")).toBe("https://wa.me/2347046435005");
    expect(whatsappHref("")).toBeNull();
    expect(whatsappHref("[WHATSAPP NUMBER]")).toBeNull();
  });
});

describe("bookingHref", () => {
  it("is off while booking is paused", () => expect(bookingHref()).toBeNull());

  it("accepts only full https links", () => {
    expect(bookingHref(" https://cal.com/wu ")).toBe("https://cal.com/wu");
    for (const value of ["", "cal.com/wu", "http://cal.com/wu", "javascript:alert(1)"]) {
      expect(bookingHref(value)).toBeNull();
    }
  });
});

describe("fromPrice", () => {
  it("shows naira in Nigeria", () => {
    expect(fromPrice("web", "NGN").price).toBe("From ₦300,000");
    expect(fromPrice("ideation", "NGN")).toEqual({ price: "From ₦200,000", extra: null });
  });

  it("shows dollars to everyone else, euro visitors included", () => {
    expect(fromPrice("web", "USD").price).toBe("From $1,200");
    for (const { slug } of site.packages) {
      expect(fromPrice(slug, "EUR")).toEqual(fromPrice(slug, "USD"));
    }
  });

  it("never mixes currencies", () => {
    for (const { price, extra } of Object.values(fromPrices)) {
      expect(`${price.NGN} ${extra?.NGN}`).not.toContain("$");
      expect(`${price.USD} ${extra?.USD}`).not.toContain("₦");
    }
  });
});
