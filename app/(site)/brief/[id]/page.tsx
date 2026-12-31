import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CopyLinkButton } from "@/components/brief/CopyLinkButton";
import { Chip } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import { getBrief } from "@/lib/brief/store";
import {
  formatBudget,
  formatPackages,
  packageLabels,
  STATUS_LABELS,
  type BriefRecord,
} from "@/lib/brief/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Project brief",
  description: "Your project brief with The WU Studios — shareable link and PDF.",
  robots: { index: false, follow: false },
  // The URL is the access key: don't pass it on as a referrer.
  referrer: "no-referrer",
};

export default function BriefPage({ params }: PageProps<"/brief/[id]">) {
  return (
    <Suspense fallback={<BriefLoading />}>
      <BriefView params={params} />
    </Suspense>
  );
}

async function BriefView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const brief = await getBrief(id);
  if (!brief) notFound();

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-ink px-pad pb-[clamp(84px,10vw,150px)] pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))] text-chalk">
        <div
          aria-hidden
          className="gridlines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        />
        <div className="relative">
          <SectionHead
            label="Project brief"
            meta={
              <>
                <span className="text-lime">{brief.id}</span>
                <span className="hidden sm:inline">Shareable link · PDF</span>
              </>
            }
          />
          <h1 className="mt-6 font-display text-[clamp(44px,7.4vw,116px)] uppercase leading-[0.86] text-chalk">
            Your brief,{" "}
            <em className="font-cond font-extrabold lowercase italic text-lime">
              on the record.
            </em>
          </h1>
        </div>
      </section>

      <section className="bg-bone px-pad text-ink">
        <BriefSheet brief={brief} />
      </section>
    </>
  );
}

function formatDate(iso: string) {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

function BriefSheet({ brief }: { brief: BriefRecord }) {
  const basics: [string, React.ReactNode][] = [
    ["Prepared for", brief.name],
    ["Email", brief.email],
    ["Business / brand", brief.business || "—"],
    ["Current website", brief.website || "—"],
    ["Project type", brief.projectType || "—"],
    ["Packages", formatPackages(brief.packages)],
    ["Timeline", brief.timeline || "—"],
    ["Budget range", formatBudget(brief.budget, brief.budgetCurrency) || "—"],
    ["Received", formatDate(brief.createdAt)],
  ];

  return (
    <article className="relative z-10 mx-auto -mt-[clamp(44px,6vw,84px)] mb-section max-w-4xl rounded-frame border border-line bg-chalk p-[clamp(20px,4vw,56px)] shadow-frame-light">
      {/* Sheet head */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="inline-flex items-center rounded-md bg-ink px-[8px] pb-[4px] pt-[6px] font-display text-[22px] leading-[0.8] text-lime"
          >
            WU
          </span>
          <div>
            <p className="font-display text-[18px] uppercase leading-none text-ink">
              The WU Studios
            </p>
            <p className="eyebrow mt-1.5 text-smoke">Project brief · {brief.id}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Chip tone="live">{STATUS_LABELS[brief.status]}</Chip>
          {brief.packages.map((slug) => (
            <Chip key={slug} tone={slug === "full" ? "indigo" : "default"}>
              {packageLabels[slug]}
            </Chip>
          ))}
          {brief.timeline ? <Chip>{brief.timeline}</Chip> : null}
        </div>
      </header>

      {/* Basics */}
      <section className="mt-8" aria-labelledby="brief-basics">
        <h2 id="brief-basics" className="eyebrow flex items-center gap-2 text-smoke">
          <span className="text-indigo">(01)</span> The basics
        </h2>
        <dl className="mt-5 grid gap-x-8 gap-y-5 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {basics.map(([label, value]) => (
            <div key={label}>
              <dt className="eyebrow text-smoke">{label}</dt>
              <dd className="mt-1.5 break-words font-body text-[15px] font-semibold leading-snug text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Goals */}
      <section className="mt-10" aria-labelledby="brief-goals">
        <h2 id="brief-goals" className="eyebrow flex items-center gap-2 text-smoke">
          <span className="text-indigo">(02)</span> What we&rsquo;re building
        </h2>
        <div className="mt-5 rounded-[10px] border border-line bg-bone p-[clamp(16px,2.4vw,28px)]">
          <p className="whitespace-pre-wrap text-lead text-ink">{brief.goals}</p>
        </div>
      </section>

      {/* Next steps */}
      <section className="mt-10" aria-labelledby="brief-next">
        <h2 id="brief-next" className="eyebrow flex items-center gap-2 text-smoke">
          <span className="text-indigo">(03)</span> What happens next
        </h2>
        <ol className="mt-5 grid gap-6 border-t border-line pt-5 md:grid-cols-3">
          {[
            ["01", "We read it properly", "A human reads every word, and checks your live site if you have one."],
            ["02", "We come back", "With sharp questions or a scoped quote — usually within one business day."],
            ["03", "We build, together", "From first idea to long after launch. Every step of the way."],
          ].map(([no, title, copy]) => (
            <li key={no} className="border-t-2 border-ink pt-3">
              <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-indigo">{no}</span>
              <h3 className="mt-2 font-body text-[16px] font-bold leading-snug text-ink">{title}</h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-smoke">{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Actions */}
      <footer className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        <CopyLinkButton path={`/brief/${brief.id}`} variant="ink" />
        <a
          href={`/brief/${brief.id}/pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center justify-center gap-3 rounded-full border-[1.5px] border-ink px-[26px] font-body text-[13px] font-extrabold uppercase leading-none tracking-[0.1em] text-ink no-underline transition-colors duration-300 hover:bg-ink hover:text-chalk"
        >
          Download PDF <span aria-hidden>↗</span>
        </a>
        <Link
          href="/start"
          className="ml-auto font-body text-[12px] font-extrabold uppercase tracking-[0.1em] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-indigo"
        >
          Start another brief →
        </Link>
      </footer>

      <p className="mt-6 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-smoke">
        Prefer email? {site.contact.email} · Quote is scoped to the work, never a template.
      </p>
    </article>
  );
}

function BriefLoading() {
  return (
    <>
      <section className="on-dark bg-ink px-pad pb-[clamp(84px,10vw,150px)] pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))] text-chalk">
        <p className="eyebrow text-ash">Project brief</p>
        <p className="mt-6 font-display text-[clamp(44px,7.4vw,116px)] uppercase leading-[0.86] text-chalk">
          Your brief, on the record.
        </p>
      </section>
      <section className="bg-bone px-pad text-ink">
        <div className="mx-auto -mt-[clamp(44px,6vw,84px)] mb-section max-w-4xl rounded-frame border border-line bg-chalk p-10">
          <p className="eyebrow text-smoke" role="status">
            Loading your brief…
          </p>
        </div>
      </section>
    </>
  );
}
