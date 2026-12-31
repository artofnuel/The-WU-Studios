import { NextResponse } from "next/server";

import { sendTeardownEmails } from "@/lib/email";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { normalizeWebsite, teardownSchema } from "@/lib/teardown";

/**
 * POST /api/teardown
 * Validate → honeypot → rate-limit → notify studio + confirm to the enquirer.
 * No record is stored: the lead lives in the studio inbox, so if that email isn't
 * delivered the visitor must be told, never shown a success.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the request as JSON." }, { status: 400 });
  }

  const parsed = teardownSchema.safeParse(body);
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

  // Honeypot — silently accept bots without emailing.
  if (input.nickname) {
    return NextResponse.json({ ok: true });
  }

  const limit = await rateLimit(`teardown:${clientIp(request.headers)}`);
  if (!limit.success) {
    const retryAfter = Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000));
    return NextResponse.json(
      { error: "Too many requests from this connection. Please try again a little later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  const website = normalizeWebsite(input.website);
  const { notified } = await sendTeardownEmails({ name: input.name, email: input.email, website });
  if (!notified) {
    return NextResponse.json(
      {
        error: `We couldn't get your request through just now. Please email ${site.contact.email} with your site address and we'll take it from there.`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
