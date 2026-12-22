import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names, letting later Tailwind utilities win over
 * earlier conflicting ones (e.g. a component's base `inline-flex` overridden
 * by a caller's `hidden` or `md:inline-flex`).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Build a URL from the site origin and a path. */
export function absoluteUrl(path: string, origin: string) {
  return `${origin.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

/** Generate a short, URL-safe brief id (client/server safe fallback; API uses crypto). */
export function briefSlug(length = 10) {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}
