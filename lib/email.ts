import "server-only";

import { Resend, type CreateEmailOptions } from "resend";

import { formatBudget, formatPackages, type BriefRecord } from "@/lib/brief/schema";
import { resolveEmail, site } from "@/lib/site";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function rows(brief: BriefRecord) {
  const items: [string, string][] = [
    ["Name", brief.name],
    ["Email", brief.email],
    ["Business", brief.business || "—"],
    ["Current site", brief.website || "—"],
    ["Project type", brief.projectType || "—"],
    ["Packages", formatPackages(brief.packages)],
    ["Timeline", brief.timeline || "—"],
    ["Budget", formatBudget(brief.budget, brief.budgetCurrency) || "—"],
  ];
  return items
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6F6F69;font:500 11px/1.4 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:6px 0;color:#0F1013;font:600 15px/1.45 Arial,sans-serif">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
}

function emailShell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#F3F1E9;padding:28px 16px">
  <div style="max-width:600px;margin:0 auto;background:#FAF9F4;border:1px solid rgba(15,16,19,.12);border-radius:14px;overflow:hidden">
    <div style="background:#0F1013;padding:20px 26px;font:400 20px/1 Arial Narrow,Impact,sans-serif;letter-spacing:.03em;text-transform:uppercase;color:#FAF9F4">
      <span style="display:inline-block;background:#C8F24E;color:#0F1013;border-radius:5px;padding:5px 7px 3px;font-size:17px">WU</span>
      <span style="margin-left:8px">${escapeHtml(title)}</span>
    </div>
    <div style="padding:26px">${body}</div>
    <div style="padding:16px 26px;border-top:1px solid rgba(15,16,19,.12);font:500 10px/1.5 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#6F6F69">
      ${escapeHtml(site.name)} · With Us is With You — every step of the way.
    </div>
  </div>
</body></html>`;
}

/** Studio inbox for notifications — the public contact address unless a real one is set. */
function studioInbox() {
  return resolveEmail(process.env.BRIEF_NOTIFY_EMAIL, site.contact.email);
}

/**
 * Send one email and report whether Resend accepted it. Resend RETURNS API errors
 * rather than throwing. Only the error name is logged: messages can quote addresses.
 */
async function deliver(resend: Resend, label: string, message: CreateEmailOptions): Promise<boolean> {
  try {
    const { error } = await resend.emails.send(message);
    if (!error) return true;
    console.error(`[email] ${label} failed: ${error.name}`);
  } catch (error) {
    console.error(`[email] ${label} failed: ${error instanceof Error ? error.name : "unknown error"}`);
  }
  return false;
}

/**
 * Send the two transactional emails for a new brief:
 *  1. Notification to the studio inbox (reply-to = the enquirer).
 *  2. Auto-reply to the enquirer with their share link + PDF.
 * Sends nothing (and says so in the result) when RESEND_API_KEY is unset.
 */
export async function sendBriefEmails(
  brief: BriefRecord,
  links: { url: string; pdf: string },
): Promise<{ notified: boolean; replied: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.BRIEF_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`;
  const notifyTo = studioInbox();
  if (!apiKey) {
    console.info("[email] RESEND_API_KEY not set — skipping brief emails.");
    return { notified: false, replied: false };
  }

  const resend = new Resend(apiKey);
  const notified = await deliver(resend, "Studio notification", {
    from,
    to: notifyTo,
    replyTo: brief.email,
    subject: `New brief ${brief.id} — ${brief.name}${brief.business ? ` (${brief.business})` : ""}`,
    html: emailShell(
      "New project brief",
      `<p style="margin:0 0 14px;font:600 20px/1.25 Arial,sans-serif;color:#0F1013">${escapeHtml(brief.name)} wants to talk about ${escapeHtml(formatPackages(brief.packages))}.</p>
       <table role="presentation" cellpadding="0" cellspacing="0" style="margin:10px 0 18px">${rows(brief)}</table>
       <div style="padding:16px;border-radius:10px;background:#F3F1E9;font:400 15px/1.55 Arial,sans-serif;color:#0F1013;white-space:pre-wrap">${escapeHtml(brief.goals)}</div>
       <p style="margin:22px 0 0"><a href="${escapeHtml(links.url)}" style="display:inline-block;background:#0F1013;color:#FAF9F4;text-decoration:none;border-radius:999px;padding:13px 22px;font:700 12px/1 Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase">Open the brief</a>
       &nbsp; <a href="${escapeHtml(links.pdf)}" style="color:#2323C9;font:700 12px/1 Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase">Download PDF</a></p>`,
    ),
  });

  const replied = await deliver(resend, "Auto-reply", {
    from,
    to: brief.email,
    replyTo: site.contact.email, // never the notify inbox, which may be private
    subject: `We have your brief — ${brief.id}`,
    html: emailShell(
      "Brief received",
      `<p style="margin:0 0 12px;font:600 22px/1.25 Arial,sans-serif;color:#0F1013">Got it, ${escapeHtml(brief.name.split(" ")[0] || brief.name)}. We're on it.</p>
       <p style="margin:0 0 14px;font:400 15px/1.6 Arial,sans-serif;color:#0F1013">Thanks for the brief. We'll read it properly and come back within one business day with questions or a scoped quote.</p>
       <p style="margin:0 0 6px;font:500 11px/1.4 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#6F6F69">Your brief</p>
       <p style="margin:0 0 4px;font:700 16px/1.4 Arial,sans-serif;color:#0F1013">${escapeHtml(brief.id)}</p>
       <p style="margin:0 0 18px;font:400 14px/1.6 Arial,sans-serif;color:#6F6F69">Bookmark this link — it's yours to share: <a href="${escapeHtml(links.url)}" style="color:#2323C9">${escapeHtml(links.url)}</a></p>
       <p style="margin:0"><a href="${escapeHtml(links.pdf)}" style="display:inline-block;background:#0F1013;color:#FAF9F4;text-decoration:none;border-radius:999px;padding:13px 22px;font:700 12px/1 Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase">Download your PDF</a></p>
       <p style="margin:20px 0 0;font:400 14px/1.6 Arial,sans-serif;color:#6F6F69">— The WU Studios. With Us is With You, every step of the way.</p>`,
    ),
  });

  return { notified, replied };
}

/**
 * Send the two emails for a teardown request: notification to the studio
 * (reply-to = enquirer) and a short confirmation to the enquirer.
 * `notified: false` means the lead was lost — the caller must not report success.
 */
export async function sendTeardownEmails(input: {
  name: string;
  email: string;
  website: string;
}): Promise<{ notified: boolean; replied: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.BRIEF_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`;
  const notifyTo = studioInbox();
  if (!apiKey) {
    console.info("[email] RESEND_API_KEY not set — skipping teardown emails.");
    return { notified: false, replied: false };
  }

  const resend = new Resend(apiKey);
  const notified = await deliver(resend, "Teardown notification", {
    from,
    to: notifyTo,
    replyTo: input.email,
    subject: `Free teardown request — ${input.name} — ${input.website}`,
    html: emailShell(
      "Teardown request",
      `<p style="margin:0 0 14px;font:600 20px/1.25 Arial,sans-serif;color:#0F1013">${escapeHtml(input.name)} would like a free teardown.</p>
       <table role="presentation" cellpadding="0" cellspacing="0" style="margin:10px 0 18px">
         <tr><td style="padding:6px 16px 6px 0;color:#6F6F69;font:500 11px/1.4 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase">Site</td><td style="padding:6px 0;color:#0F1013;font:600 15px/1.45 Arial,sans-serif"><a href="${escapeHtml(input.website)}" style="color:#2323C9">${escapeHtml(input.website)}</a></td></tr>
         <tr><td style="padding:6px 16px 6px 0;color:#6F6F69;font:500 11px/1.4 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase">Email</td><td style="padding:6px 0;color:#0F1013;font:600 15px/1.45 Arial,sans-serif">${escapeHtml(input.email)}</td></tr>
       </table>
       <p style="margin:0;font:400 14px/1.6 Arial,sans-serif;color:#6F6F69">Reply within two working days with up to five fixes and the offer of a free 20-minute call.</p>`,
    ),
  });

  // Don't tell the visitor "got it" when the studio never received the request.
  if (!notified) return { notified, replied: false };

  const replied = await deliver(resend, "Teardown auto-reply", {
    from,
    to: input.email,
    replyTo: site.contact.email, // never the notify inbox, which may be private
    subject: "Your free teardown request — The WU Studios",
    html: emailShell(
      "Teardown requested",
      `<p style="margin:0 0 12px;font:600 22px/1.25 Arial,sans-serif;color:#0F1013">Got it, ${escapeHtml(input.name.split(" ")[0] || input.name)}.</p>
       <p style="margin:0 0 14px;font:400 15px/1.6 Arial,sans-serif;color:#0F1013">We'll go through ${escapeHtml(input.website)} ourselves and email you within two working days with up to five fixes on one page, and an honest answer on whether we're the right people to make them. Free, with no obligation.</p>
       <p style="margin:0 0 14px;font:400 15px/1.6 Arial,sans-serif;color:#0F1013">We may check in about it up to three times, then we'll stop. Reply "stop" any time and we will.</p>
       <p style="margin:20px 0 0;font:400 14px/1.6 Arial,sans-serif;color:#6F6F69">— The WU Studios. With Us is With You, every step of the way.</p>`,
    ),
  });

  return { notified, replied };
}
