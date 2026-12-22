import { z } from "zod";

/**
 * Three-field lead magnet form: a free 20-minute teardown of your site.
 * Shared by the client form and POST /api/teardown.
 */
export const teardownSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please add your name.")
    .max(80, "That name is a little long."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter a valid email address.")),
  website: z
    .string()
    .trim()
    .min(4, "Add your site address.")
    .max(300, "That address is too long.")
    .refine(
      (value) =>
        /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(:\d+)?(\/[^\s]*)?$/i.test(value),
      "Enter a site address like yourbrand.com",
    ),
  /** Honeypot — must stay empty */
  nickname: z.string().max(120).optional().default(""),
});

export type TeardownInput = z.infer<typeof teardownSchema>;

/** Normalise a submitted address into a full https URL. */
export function normalizeWebsite(value: string) {
  const trimmed = value.trim().replace(/\s+/g, "");
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
