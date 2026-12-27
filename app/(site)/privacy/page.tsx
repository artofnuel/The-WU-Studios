import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Plain-language privacy, cookies and analytics disclosure for The WU Studios — what we collect through the brief and teardown forms, who processes it and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "22 December 2026";

const sections = [
  {
    id: "who-we-are",
    number: "01",
    title: "Who we are",
    body: (
      <>
        <p>
          The WU Studios (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a small web studio. This notice
          explains what happens to your information when you use {site.url.replace(/^https?:\/\//, "")},
          send us a brief, or ask for a free teardown.
        </p>
        <p>
          We have tried to write it the way we write everything else: plainly. If anything is
          unclear, email{" "}
          <a href={`mailto:${site.contact.email}`} className="font-semibold text-indigo underline underline-offset-4">
            {site.contact.email}
          </a>{" "}
          and we will explain.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    number: "02",
    title: "What we collect",
    body: (
      <>
        <p className="font-semibold text-ink">When you request a quote (the brief):</p>
        <ul>
          <li>Your name and email address (required).</li>
          <li>
            Business name, current website, project type, packages, timeline, budget range (and the
            currency shown when you picked it) and the description of what you are building —
            whatever you choose to include.
          </li>
          <li>The date and time you sent the brief, and basic request details such as your IP address and browser user agent, kept with the record for security.</li>
        </ul>
        <p className="mt-4 font-semibold text-ink">When you request a free teardown:</p>
        <ul>
          <li>Your name, email address and the website address you would like us to review.</li>
          <li>We send these to our studio inbox so we can reply. We do not store teardown requests in a database.</li>
        </ul>
        <p className="mt-4 font-semibold text-ink">When you simply browse:</p>
        <ul>
          <li>
            Hosting, performance and privacy-friendly analytics data (pages viewed, rough region,
            device and load timings). We use Vercel Analytics and Speed Insights, which do not use
            advertising cookies or track you across other sites.
          </li>
          <li>Short-lived IP-based rate limiting on the forms to stop spam and abuse.</li>
          <li>
            Your approximate country (read from our hosting platform&rsquo;s request headers) to
            show budget ranges in a familiar currency. We do not store it; you can switch currency
            at any time.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    number: "03",
    title: "Cookies & local storage",
    body: (
      <>
        <p>
          We do not set advertising or cross-site tracking cookies, and there is no cookie banner
          because there is nothing to opt in to.
        </p>
        <p>
          While you fill in the brief, your answers are saved in your own browser&rsquo;s{" "}
          <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[12px]">sessionStorage</code>{" "}
          under the key <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[12px]">wu-brief-draft</code>{" "}
          so you do not lose them on a refresh. That data stays on your device, clears when you
          close the tab, and is removed when you send the brief. You can clear it at any time from
          your browser settings.
        </p>
      </>
    ),
  },
  {
    id: "why",
    number: "04",
    title: "Why we use it",
    body: (
      <ul>
        <li>
          <strong className="font-semibold text-ink">To answer you.</strong> Reading your brief,
          preparing a quote and replying to the teardown request — steps you have asked for before
          any contract exists.
        </li>
        <li>
          <strong className="font-semibold text-ink">To keep the site safe.</strong> Rate limiting
          and basic request logs, because forms attract spam (our legitimate interest).
        </li>
        <li>
          <strong className="font-semibold text-ink">To understand what helps.</strong> Aggregate,
          privacy-friendly traffic and speed figures, so we can fix what is slow or unused.
        </li>
      </ul>
    ),
  },
  {
    id: "sharing",
    number: "05",
    title: "Who else sees it",
    body: (
      <>
        <p>
          We do not sell your information and we do not share it for advertising. We use a small
          number of service providers who process it on our instructions:
        </p>
        <ul>
          <li><strong className="font-semibold text-ink">Sanity</strong> — stores brief records in a private dataset that is never readable by the public.</li>
          <li><strong className="font-semibold text-ink">Resend</strong> — delivers the notification and confirmation emails.</li>
          <li><strong className="font-semibold text-ink">Vercel</strong> — hosting, privacy-friendly analytics and speed monitoring.</li>
          <li><strong className="font-semibold text-ink">Upstash</strong> — rate limiting for the forms (stores a short-lived counter keyed to an IP hash).</li>
        </ul>
        <p className="mt-4">
          Some of these providers process data outside your country (for example in the EU or the
          United States). Where required, transfers rely on standard contractual clauses. If you
          send us a project that involves third-party tools, we will tell you before adding any
          others.
        </p>
      </>
    ),
  },
  {
    id: "sharing-a-brief",
    number: "06",
    title: "The share link is public to whoever has it",
    body: (
      <>
        <p>
          Every brief gets a private link and a PDF so you can pass it to a partner, investor or
          co-founder. The link is long and unguessable, marked <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[12px]">noindex</code>,
          and anyone who has the URL can open it. Treat it like a shared document. Do not include
          anything in a brief that you would not want a recipient of that link to read.
        </p>
        <p>
          Want a brief or its link deleted? Email us from the address on the brief and we will
          remove it.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    number: "07",
    title: "How long we keep it",
    body: (
      <ul>
        <li>Briefs: kept while we are in touch about your project and for a reasonable period afterwards (normally up to 24 months from the last conversation), then deleted. Ask us sooner and we will delete it sooner.</li>
        <li>Teardown requests: kept in the studio inbox until handled, then archived for up to 12 months.</li>
        <li>Emails: kept for as long as needed to deal with your enquiry and for our business records.</li>
        <li>Analytics and rate-limiting data: aggregated or short-lived (minutes to hours).</li>
      </ul>
    ),
  },
  {
    id: "rights",
    number: "08",
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live — including under the GDPR (UK/EU) and POPIA (South Africa)
          — you can ask us to:
        </p>
        <ul>
          <li>confirm what personal information we hold about you, and give you a copy;</li>
          <li>correct information that is wrong or out of date;</li>
          <li>delete your information;</li>
          <li>object to or restrict certain processing (for example, our legitimate-interest uses);</li>
          <li>withdraw consent you previously gave, at any time.</li>
        </ul>
        <p className="mt-4">
          Email{" "}
          <a href={`mailto:${site.contact.email}`} className="font-semibold text-indigo underline underline-offset-4">
            {site.contact.email}
          </a>{" "}
          from the address you used and we will respond within 30 days. You also have the right to
          complain to your local data-protection authority (for example the ICO in the UK, your
          EU supervisory authority, or the Information Regulator in South Africa).
        </p>
      </>
    ),
  },
  {
    id: "changes",
    number: "09",
    title: "Changes to this notice",
    body: (
      <p>
        If we add a tool or change how the site works, we will update this page and the date
        above. Material changes affecting an open brief or teardown request will be emailed to
        you first.
      </p>
    ),
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Privacy"
        meta={
          <>
            <span>Last updated</span>
            <span className="text-lime">{LAST_UPDATED}</span>
          </>
        }
        title={
          <>
            Privacy,{" "}
            <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
              plainly.
            </em>
          </>
        }
        lead="What we collect when you browse, send a brief or ask for a teardown — why we collect it, who processes it, and how to have it deleted. No tracking cookies, no selling data."
      />

      <section className="bg-bone px-pad py-section text-ink">
        <div className="grid gap-x-[clamp(28px,5vw,80px)] gap-y-10 lg:grid-cols-[0.32fr_0.68fr]">
          {/* On this page — sticky */}
          <aside className="lg:sticky lg:top-[calc(var(--nav-h)+28px)] lg:self-start">
            <p className="eyebrow text-smoke">On this page</p>
            <nav aria-label="Privacy sections" className="mt-4 border-t border-line">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-baseline gap-3 border-b border-line py-2.5 text-[14px] font-semibold text-ink no-underline transition-colors hover:text-indigo"
                >
                  <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-indigo">
                    {section.number}
                  </span>
                  {section.title}
                </a>
              ))}
            </nav>
            <div className="mt-6 rounded-frame border border-line bg-chalk p-5">
              <p className="eyebrow text-smoke">Questions or deletion</p>
              <a
                href={`mailto:${site.contact.email}`}
                className="mt-2 block break-all text-[14px] font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-indigo"
              >
                {site.contact.email}
              </a>
              <p className="mt-2 text-[13px] leading-[1.55] text-smoke">
                {site.contact.location} · {site.contact.city}
              </p>
            </div>
          </aside>

          {/* Sections */}
          <div className="max-w-[68ch]">
            <p className="rounded-frame border border-line bg-chalk p-[clamp(18px,2.4vw,28px)] text-[15px] leading-[1.65] text-ink/85">
              <strong className="font-bold text-ink">The short version:</strong> we collect what you
              type into the brief or teardown form, use it to reply and quote, store briefs in a
              private Sanity dataset, send emails through Resend, and never sell it. The share link
              is readable by anyone you give it to. There are no advertising cookies.
            </p>

            <div className="mt-4">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-[calc(var(--nav-h)+28px)] border-b border-line py-9 last:border-b-0"
                >
                  <p className="eyebrow text-smoke">
                    <span className="mr-2 text-indigo">({section.number})</span>
                  </p>
                  <h2 className="mt-2 font-display text-[clamp(30px,3.6vw,52px)] uppercase leading-[0.92] text-ink">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-3 text-[15px] leading-[1.7] text-ink/80 [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.68em] [&_li]:before:h-1 [&_li]:before:w-1 [&_li]:before:rounded-full [&_li]:before:bg-indigo [&_ul]:space-y-2">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
