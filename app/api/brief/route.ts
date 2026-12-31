import { NextResponse } from "next/server";

import { newBriefId } from "@/lib/brief/id";
import { briefSchema } from "@/lib/brief/schema";
import { createBrief, isBriefStoreConfigured } from "@/lib/brief/store";
import { sendBriefEmails } from "@/lib/email";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/site";

/**
 * POST /api/brief
 * Validate → rate-limit → store in the private Sanity `briefs` dataset → email
 * studio + enquirer → return the share link + PDF URL.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the brief as JSON." }, { status: 400 });
  }

  const parsed = briefSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 422 },
    );
  }

  const input = parsed.data;

  // Honeypot — silently accept bot submissions without storing or emailing.
  if (input.company_website) {
    const id = newBriefId();
    return NextResponse.json({ id, url: `/brief/${id}`, pdf: `/brief/${id}/pdf`, ok: true });
  }

  const limit = await rateLimit(`brief:${clientIp(request.headers)}`);
  if (!limit.success) {
    const retryAfter = Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000));
    return NextResponse.json(
      { error: "Too many briefs from this connection. Please try again a little later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  if (!isBriefStoreConfigured()) {
    return NextResponse.json(
      {
        error:
          `We couldn't take your brief just now. Please email ${site.contact.email} and we'll pick it up right away.`,
      },
      { status: 503 },
    );
  }

  const id = newBriefId();
  const record = {
    id,
    name: input.name,
    email: input.email,
    business: input.business,
    website: input.website,
    projectType: input.projectType,
    packages: input.packages,
    timeline: input.timeline,
    budget: input.budget,
    budgetCurrency: input.budgetCurrency,
    goals: input.goals,
    status: "received" as const,
    createdAt: new Date().toISOString(),
  };

  try {
    await createBrief(id, input, { userAgent: request.headers.get("user-agent") ?? "" });
  } catch (error) {
    // Message only: the full Sanity error can carry the submitted fields.
    console.error("[brief] Failed to store brief.", error instanceof Error ? error.message : "");
    return NextResponse.json(
      { error: "We couldn't save your brief just now. Please try again in a moment." },
      { status: 500 },
    );
  }

  const url = `${site.url}/brief/${id}`;
  const pdf = `${url}/pdf`;

  // Emails are best-effort — the brief is already stored and the link works.
  // `copySent` tells the form whether it may promise the visitor a copy by email.
  const { notified, replied } = await sendBriefEmails(record, { url, pdf });
  // No id in the log: it is the brief's access key.
  if (!notified) console.error("[brief] Stored, but the studio was NOT notified. Check /admin/briefs.");

  return NextResponse.json({ ok: true, id, url, pdf, copySent: replied }, { status: 201 });
}
