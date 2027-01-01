import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Plain-language privacy, cookies and analytics disclosure for The WU Studios — what we collect through the brief and teardown forms, who processes it and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "1 January 2027";

/** Must match the code: forms, lib/email.ts, lib/rate-limit.ts, lib/store/*, VercelInsights. */
const SITE_HOST = site.url.replace(/^https?:\/\//, "");

function EmailLink() {
  return (
    <a href={`mailto:${site.contact.email}`} className="font-semibold text-indigo underline underline-offset-4">
      {site.contact.email}
    </a>
  );
}

function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded bg-bone px-1.5 py-0.5 font-mono text-[12px]">{children}</code>;
}

const sections = [
  {
    id: "who-we-are",
    number: "01",
    title: "Who we are",
    body: (
      <>
        <p>
          WU Studios, shown on this site as The WU Studios (&ldquo;we&rdquo;, &ldquo;us&rdquo;), is a
          small web studio based in Lagos, Nigeria, working with clients worldwide. We decide how and why the information described
          here is used, which makes us the &ldquo;data controller&rdquo; under Nigerian law and the
          GDPR, and the &ldquo;responsible party&rdquo; under South Africa&rsquo;s POPIA.
        </p>
        <p>
          This notice explains what happens to your information when you use {SITE_HOST}, send us a
          brief, or ask for a free teardown.
        </p>
        <p>
          We have tried to write it the way we write everything else: plainly. If anything is
          unclear, email <EmailLink /> and we will explain.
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
          <li>
            Your name, your email address and a description of what you are building (required).
          </li>
          <li>
            Business name, current website, project type, packages, timeline and budget range:
            whatever you choose to include. We also save the currency the budgets were shown in,
            which is normally based on your country.
          </li>
          <li>
            The date and time you sent it, and your browser&rsquo;s user agent (a line of text
            naming your browser and device type). We do not save your IP address with the brief.
          </li>
        </ul>
        <p className="mt-4 font-semibold text-ink">When you request a free teardown:</p>
        <ul>
          <li>Your name, email address and the website address you would like us to review.</li>
          <li>
            These are emailed to our studio inbox so we can reply and check in about your
            teardown. We do not store teardown requests in a database.
          </li>
        </ul>
        <p className="mt-4 font-semibold text-ink">When you email us:</p>
        <ul>
          <li>Your email address and whatever you write or attach.</li>
        </ul>
        <p className="mt-4 font-semibold text-ink">When you message us on WhatsApp:</p>
        <ul>
          <li>
            Your WhatsApp number, your profile name and the messages you send us. Opening the
            WhatsApp link is your choice, and the site itself sends WhatsApp nothing.
          </li>
        </ul>
        <p className="mt-4 font-semibold text-ink">When you simply browse:</p>
        <ul>
          <li>
            Page views and load timings, through Vercel Web Analytics and Speed Insights. This
            includes the page address, the site that referred you, your approximate location (down
            to city), and your browser, operating system and device type. Pages showing a brief are
            left out. Vercel tells visitors apart with a code created from the request, not with
            third-party cookies, and does not follow you across other websites.
          </li>
          <li>
            Your approximate country, read from our hosting platform&rsquo;s request headers, so we
            can show prices and budget ranges in a familiar currency. We do not store the country itself. You can
            switch currency at any time.
          </li>
        </ul>
        <p className="mt-4 font-semibold text-ink">When you send either form:</p>
        <ul>
          <li>
            Your IP address, used for a short time to limit how many forms one connection can send.
            This is how we slow down spam.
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
          We do not set advertising or cross-site tracking cookies. The site does save two things in
          your own browser:
        </p>
        <ul>
          <li>
            <Strong>Your brief draft.</Strong> While you fill in the brief, your answers, including
            your name and email, are saved in <Code>sessionStorage</Code> under the key{" "}
            <Code>wu-brief-draft</Code>, so a refresh does not lose them. The draft normally goes
            when you close the tab, and your answers are cleared when you send the brief.
          </li>
          <li>
            <Strong>Your currency choice.</Strong> If you switch currency, we save that choice in{" "}
            <Code>localStorage</Code> under the key <Code>wu-budget-currency</Code>, so the site
            remembers it next time. It stays until you clear it.
          </li>
        </ul>
        <p>
          Both stay on your device until you send the form. You can clear them at any time in your
          browser settings.
        </p>
      </>
    ),
  },
  {
    id: "why",
    number: "04",
    title: "Why we use it",
    body: (
      <>
        <ul>
          <li>
            <Strong>To answer you.</Strong> We read your brief or teardown request, reply, and
            prepare a quote if you asked for one. The legal basis is taking steps you asked for
            before a contract (section 25(1)(b)(i) of the Nigeria Data Protection Act 2023, and
            Article 6(1)(b) of the GDPR).
          </li>
          <li>
            <Strong>To check in about your teardown.</Strong> After we send it, we may email you up to
            three times to ask if it was useful and whether you would like help with it. Tell us to
            stop and we will. The legal basis is our legitimate interest in following up on work you
            asked for (section 25(1)(b)(v) of the Nigerian Act, and Article 6(1)(f) of the GDPR).
          </li>
          <li>
            <Strong>To keep the site safe.</Strong> We limit repeat form submissions and keep the
            browser user agent with each brief, because forms attract spam. The legal basis is our
            legitimate interest in a working, secure site (section 25(1)(b)(v) of the Nigerian Act,
            and Article 6(1)(f) of the GDPR).
          </li>
          <li>
            <Strong>To understand what helps.</Strong> We look at traffic and speed figures so we
            can fix what is slow or unused. The legal basis is our legitimate interest in improving
            the site, under the same provisions.
          </li>
        </ul>
        <p>
          You do not have to give us any of this. Without a name and email address, though, we
          cannot reply to a brief or a teardown request.
        </p>
        <p>
          We do not use your information to make automated decisions that have legal or similarly
          significant effects on you. A person reads each brief.
        </p>
      </>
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
          number of service providers to run the site and our email:
        </p>
        <ul>
          <li><Strong>Sanity</Strong> stores brief records in a private dataset.</li>
          <li><Strong>Resend</Strong> delivers the notification and confirmation emails.</li>
          <li><Strong>Google</Strong> provides the Gmail inbox we use for email.</li>
          <li><Strong>Vercel</Strong> hosts the site and provides analytics and speed monitoring.</li>
          <li>
            <Strong>Upstash</Strong>, where we have it switched on, holds a short-lived counter
            linked to your IP address so we can limit repeat form submissions. Otherwise, that
            counter sits in our server&rsquo;s temporary memory at Vercel.
          </li>
        </ul>
        <p>
          If you choose to message us there, <Strong>WhatsApp</Strong> (owned by Meta) also handles
          your number, profile name and messages, under its own terms.
        </p>
        <p>
          These providers may handle your information outside Nigeria and outside your own country,
          for example in the United States. When you send a brief or a teardown request, we need to
          pass it to the providers listed above to do what you asked. For those requests we rely on section 43(1)(b) of
          the Nigeria Data Protection Act, which allows a transfer needed to take steps at your
          request before a contract.
        </p>
        <p>If your project involves other third-party tools, we will tell you before adding them.</p>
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
          Every brief gets its own link and a PDF, so you can pass it to a partner, investor or
          co-founder. The link contains a random code and we ask search engines not to list it, but
          there is no password: anyone who has the link can open the brief and see everything in it,
          including your name and email address. Treat it like a shared document, and leave out
          anything you would not want a recipient to read.
        </p>
        <p>
          Want a brief deleted? Email us from the address on the brief. Once we delete the record,
          the link and its PDF stop working. We cannot recall copies that someone has already
          downloaded or forwarded.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    number: "07",
    title: "How long we keep it",
    body: (
      <>
        <ul>
          <li>
            <Strong>Briefs that do not become a project:</Strong> up to 6 months after our last
            conversation, then deleted.
          </li>
          <li>
            <Strong>Teardown requests:</Strong> up to 6 months after our last message about it, then
            deleted from our inbox.
          </li>
          <li>
            <Strong>Briefs that become a project:</Strong> for as long as we work together, and
            afterwards only for as long as we need them for tax, accounting or a legal claim.
          </li>
          <li>
            <Strong>Other emails:</Strong> up to 6 months after the conversation ends, unless we need
            them for one of those same reasons.
          </li>
          <li>
            <Strong>WhatsApp messages:</Strong> up to 6 months after the conversation ends, then
            deleted, unless it becomes a project.
          </li>
          <li>
            <Strong>Rate-limit counters:</Strong> about 20 minutes in Upstash. If the counter is in
            our server&rsquo;s memory instead, it goes when that memory is cleared, at the latest
            when the server restarts.
          </li>
          <li>
            <Strong>Analytics:</Strong> Vercel discards visitor sessions after 24 hours. We keep the
            traffic and speed figures, which do not name you.
          </li>
        </ul>
        <p>
          We delete by hand, not automatically. Ask us sooner and we will delete it sooner. Our
          providers may keep their own delivery logs or backups for a further period under their
          terms.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    number: "08",
    title: "Your rights",
    body: (
      <>
        <p>
          Under the Nigeria Data Protection Act 2023, and under laws such as the GDPR (UK and EU)
          and POPIA (South Africa) where they apply to you, you can ask us to:
        </p>
        <ul>
          <li>
            confirm what personal information we hold about you, and give you a copy in a common
            electronic format;
          </li>
          <li>correct information that is wrong, incomplete or out of date;</li>
          <li>delete your information;</li>
          <li>pause our use of it while a request or objection is sorted out;</li>
          <li>stop using it where you object, including uses based on our legitimate interests.</li>
        </ul>
        <p>
          We do not rely on your consent for anything described in this notice. If we ever ask for
          it, you can withdraw it at any time. Some of these rights have limits. If we cannot do
          what you ask, we will tell you why.
        </p>
        <p>
          Email <EmailLink /> from the address you used, and we will respond within 30 days.
        </p>
        <p>You can also complain to a regulator, and you do not have to come to us first:</p>
        <ul>
          <li>
            <Strong>Nigeria:</Strong> the Nigeria Data Protection Commission (NDPC),{" "}
            <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo underline underline-offset-4">
              ndpc.gov.ng
            </a>
            , info@ndpc.gov.ng.
          </li>
          <li><Strong>UK:</Strong> the Information Commissioner&rsquo;s Office (ICO).</li>
          <li><Strong>EU:</Strong> the data protection authority in your country.</li>
          <li><Strong>South Africa:</Strong> the Information Regulator.</li>
        </ul>
      </>
    ),
  },
  {
    id: "changes",
    number: "09",
    title: "Changes to this notice",
    body: (
      <p>
        If we add a tool or change how the site works, we will update this page and the date at the
        top. If a change makes a real difference to a brief or teardown request you have open with
        us, we will also email you.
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
        lead="What we collect when you browse, send a brief or ask for a teardown, why we collect it, who handles it, and how to have it deleted. No advertising cookies, no selling data."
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
              type into the brief or teardown form and use it to reply, quote and check in about a teardown. Briefs are stored in
              a private Sanity dataset, and emails go through Resend and Gmail. We never sell your
              information. Anyone who has a brief&rsquo;s share link can read that brief. There are no
              advertising cookies.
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
