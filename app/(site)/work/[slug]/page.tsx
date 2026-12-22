import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  JsonLd,
  breadcrumbSchema,
  caseSchema,
} from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import { Frame } from "@/components/ui/Frame";
import { getProject, getProjects } from "@/lib/content";
import {
  DetailTile,
  detailLabelFor,
  frameUrlFor,
  PhoneFrame,
  ProjectFrame,
} from "@/components/work/ProjectVisual";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Build not found" };
  const title = `${project.title} — ${project.type} for ${project.client}`;
  const description = project.outcome || project.summary;
  const image = `/og/${project.slug}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description,
      url: `/work/${project.slug}`,
      type: "article",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default function CasePage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<CaseLoading />}>
      <CaseView params={params} />
    </Suspense>
  );
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

async function CaseView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length] ?? project;
  const liveHost = frameUrlFor(project);
  const hasTestimonial = Boolean(project.testimonial?.quote && project.testimonial.permission);

  return (
    <article>
      <JsonLd data={caseSchema(project)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />
      {/* 1 — Hero */}
      <section className="on-dark relative overflow-hidden bg-ink px-pad pb-[clamp(48px,6vw,96px)] pt-[calc(var(--nav-h)+clamp(24px,3.4vw,48px))] text-chalk">
        <div
          aria-hidden
          className="gridlines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[12%] top-[12%] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(59,59,245,0.24)_0%,transparent_68%)]"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/work"
              className="eyebrow text-ash no-underline transition-colors hover:text-lime"
            >
              ← The index
            </Link>
            <span className="eyebrow text-ash">
              Build log <span className="text-lime">{pad(index + 1)}</span> / {pad(projects.length)}
            </span>
          </div>

          <div className="mt-8 grid items-end gap-x-[clamp(28px,4.4vw,72px)] gap-y-10 lock:grid-cols-[1.08fr_0.92fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="indigo">{project.type}</Chip>
                <Chip tone="outline-light">{project.year || "Live"}</Chip>
                <Chip tone="outline-light">{project.filter.replace("-", " ")}</Chip>
              </div>
              <h1 className="mt-6 font-display text-[clamp(52px,9.4vw,164px)] uppercase leading-[0.84] tracking-[-0.005em] text-chalk">
                {project.title}
              </h1>
              <p className="mt-6 max-w-[46ch] text-lead text-chalk/85">
                {project.outcome || project.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
                <Button href={project.liveUrl} variant="solid" external>
                  Visit live site <span aria-hidden>↗</span>
                </Button>
                <Link
                  href={`/work/${next.slug}`}
                  className="group inline-flex items-center gap-2 border-b-[1.5px] border-chalk/60 pb-1 font-body text-xs font-extrabold uppercase leading-none tracking-[0.1em] text-chalk no-underline transition-colors hover:border-lime hover:text-lime"
                >
                  Next build: {next.title}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>

            <ProjectFrame project={project} priority className="w-full" />
          </div>
        </div>
      </section>

      {/* 2 — Meta row */}
      <section className="border-b border-line bg-chalk px-pad text-ink" aria-label="Project details">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 py-7 sm:grid-cols-3 lg:grid-cols-5">
          {[
            ["Client", project.client],
            ["Sector", project.sector || "—"],
            ["Services", project.services.join(", ") || "Web Building & Management"],
            ["Year", project.year || "—"],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="eyebrow text-smoke">{label}</dt>
              <dd className="mt-2 text-[14px] font-semibold leading-snug text-ink">{value}</dd>
            </div>
          ))}
          <div className="min-w-0">
            <dt className="eyebrow text-smoke">Live</dt>
            <dd className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-indigo no-underline underline-offset-4 hover:underline"
              >
                <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-lime ring-2 ring-ink/10" />
                {liveHost} <span aria-hidden>↗</span>
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* 3 — The brief */}
      <section className="bg-bone px-pad py-section text-ink">
        <SectionHead
          tone="on-light"
          index="01"
          label="The brief"
          meta={<span>{project.type} · {project.year || "Live"}</span>}
        />
        <div className="mt-8 grid gap-x-[clamp(28px,5vw,80px)] gap-y-8 lg:grid-cols-[1.05fr_0.95fr]">
          <h2 className="font-display text-[clamp(34px,4.8vw,80px)] uppercase leading-[0.9] text-ink">
            {project.tagline}
          </h2>
          <div className="space-y-5 text-lead text-ink/80">
            <p>{project.situation || project.summary}</p>
            {project.constraint ? (
              <p className="border-l-2 border-indigo pl-5 text-[clamp(17px,1.5vw,21px)] font-semibold leading-[1.45] text-ink">
                {project.constraint}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* 4 — What we changed */}
      {project.changes.length > 0 ? (
        <section className="border-t border-line bg-chalk px-pad py-section text-ink">
          <SectionHead
            tone="on-light"
            index="02"
            label="What we changed"
            meta={<span>{pad(project.changes.length)} moves</span>}
          />
          <div className="mt-10 grid gap-x-[clamp(28px,5vw,80px)] gap-y-12 md:grid-cols-2">
            {project.changes.map((change, i) => (
              <article key={change.title} className="flex flex-col">
                <DetailTile
                  slug={project.slug}
                  label={detailLabelFor(project.slug, i)}
                  index={pad(i + 1)}
                  className="h-[clamp(160px,17vw,240px)]"
                />
                <div className="mt-6 flex items-baseline gap-4 border-t border-line pt-5">
                  <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-indigo">
                    ({pad(i + 1)})
                  </span>
                  <h3 className="font-display text-[clamp(26px,3vw,44px)] uppercase leading-[0.92] text-ink">
                    {change.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.65] text-smoke">
                  {change.copy}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* 5 — What we built (replaces before/after until real before shots exist) */}
      <section className="on-dark relative overflow-hidden bg-ink-2 px-pad py-section text-chalk">
        <div
          aria-hidden
          className="gridlines pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />
        <div className="relative">
          <SectionHead
            tone="on-dark"
            index="03"
            label="What we built"
            meta={<span>Desktop &amp; mobile</span>}
          />
          <div className="mt-8 grid items-center gap-x-[clamp(28px,5vw,80px)] gap-y-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <ProjectFrame project={project} className="w-full" />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line-l pt-3">
                <span className="meta text-ash">{liveHost}</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta text-lime no-underline transition-opacity hover:opacity-75"
                >
                  Open it live ↗
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center gap-6">
              <PhoneFrame slug={project.slug} tall={project.tall} />
              <div className="w-full max-w-[300px] border-t border-line-l pt-4 text-center">
                <p className="eyebrow text-ash">No before shot? No problem.</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-chalk/75">
                  This is a new build, so there&rsquo;s no old site to compare. Here is the desktop
                  and mobile experience as launched — the same work your customers see today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — The result */}
      <section className="bg-bone px-pad py-section text-ink">
        <SectionHead
          tone="on-light"
          index="04"
          label="The result"
          meta={<Chip tone="live">Live at {liveHost}</Chip>}
        />

        <div className="mt-8 grid gap-x-[clamp(28px,5vw,80px)] gap-y-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            {project.metrics.length > 0 ? (
              <dl className="grid gap-6 sm:grid-cols-2">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="border-t-2 border-ink pt-4">
                    <dt className="eyebrow text-smoke">{metric.label}</dt>
                    <dd className="mt-2 font-display text-[clamp(40px,5vw,76px)] uppercase leading-[0.86] text-ink">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="rounded-frame border border-line bg-chalk p-[clamp(20px,3vw,40px)]">
                <p className="eyebrow text-smoke">Status</p>
                <p className="mt-3 font-display text-numeral uppercase leading-[0.82] text-indigo">
                  Live.
                </p>
                <p className="mt-4 break-words font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-smoke">
                  {liveHost}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Chip tone="live">Serving real visitors</Chip>
                  <Chip>{project.type}</Chip>
                </div>
              </div>
            )}
          </div>

          <div>
            <p className="text-[clamp(19px,2vw,28px)] font-semibold leading-[1.35] text-ink">
              {project.result ||
                "The build is live, working and owned by the client. Open it and judge the work for yourself."}
            </p>

            {hasTestimonial && project.testimonial ? (
              <figure className="mt-8 border-t border-line pt-6">
                <blockquote className="font-display text-quote uppercase leading-[1.05] text-ink">
                  &ldquo;{project.testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-[14px] font-bold text-ink">{project.testimonial.name}</span>
                  <span className="text-[13px] text-smoke">
                    {[project.testimonial.role, project.testimonial.company]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                  {project.testimonial.metric ? (
                    <Chip tone="lime" className="h-6 px-2.5 text-[9px]">
                      {project.testimonial.metric}
                    </Chip>
                  ) : null}
                </figcaption>
              </figure>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={project.liveUrl} variant="ink" external>
                Visit {frameUrlFor(project)} <span aria-hidden>↗</span>
              </Button>
              <span className="eyebrow text-smoke">Opens in a new tab</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — Screens */}
      <section className="border-t border-line bg-chalk px-pad pb-section pt-[clamp(48px,6vw,96px)] text-ink">
        <SectionHead
          tone="on-light"
          index="05"
          label="Screens"
          meta={<span>{project.title} · {project.year || "Live"}</span>}
        />
        <div className="mt-8 grid gap-4 md:grid-cols-12 md:gap-5">
          {project.gallery.length > 0 ? (
            <>
              {project.gallery.map((image, i) => (
                <Frame
                  key={`${image.url}-${i}`}
                  url={liveHost}
                  image={image}
                  tone="light"
                  className={i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : "md:col-span-4"}
                />
              ))}
            </>
          ) : (
            <>
              <ProjectFrame project={project} className="md:col-span-8" />
              <div className="grid gap-4 md:col-span-4 md:gap-5">
                <DetailTile slug={project.slug} label={detailLabelFor(project.slug, 1)} className="min-h-[140px]" />
                <DetailTile slug={project.slug} label={detailLabelFor(project.slug, 2)} className="min-h-[140px]" />
              </div>
              <DetailTile slug={project.slug} label={detailLabelFor(project.slug, 3)} className="min-h-[190px] md:col-span-4" />
              <DetailTile slug={project.slug} label={detailLabelFor(project.slug, 0)} className="min-h-[190px] md:col-span-4" />
              <div className="flex items-center justify-center rounded-[12px] border border-line bg-bone p-4 md:col-span-4">
                <PhoneFrame slug={project.slug} tall={project.tall} className="max-w-[168px]" />
              </div>
            </>
          )}
        </div>
      </section>

      {/* 8 — Next build */}
      <section id="next" className="on-dark relative overflow-hidden bg-ink px-pad py-section text-chalk">
        <Link
          href={`/work/${next.slug}`}
          className="group block no-underline"
          aria-label={`Next build: ${next.title}`}
        >
          <SectionHead
            tone="on-dark"
            label="Next build"
            meta={
              <span className="inline-flex items-center gap-2 text-lime">
                Open the build log
                <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            }
          />
          <div className="mt-8 grid items-center gap-x-[clamp(28px,5vw,80px)] gap-y-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-lime">
                {pad(((index + 1) % projects.length) + 1)} — {next.client}
              </span>
              <h2 className="mt-4 font-display text-[clamp(44px,7vw,120px)] uppercase leading-[0.86] text-chalk transition-colors duration-300 group-hover:text-lime">
                {next.title}
              </h2>
              <p className="mt-5 max-w-[42ch] text-lead text-chalk/80">
                {next.outcome || next.summary}
              </p>
            </div>
            <ProjectFrame
              project={next}
              className="w-full transition-transform duration-500 ease-brand-out group-hover:-translate-y-1.5"
            />
          </div>
        </Link>
      </section>

      {/* 9 — CTA band */}
      <section className="on-dark relative overflow-hidden bg-indigo px-pad py-section text-chalk">
        <div
          aria-hidden
          className="gridlines pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-chalk/80">
              <span className="mr-2 text-lime">(06)</span> Your build next
            </p>
            <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(48px,8vw,148px)] uppercase leading-[0.84] text-chalk">
              Want a build{" "}
              <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
                like this?
              </em>
            </h2>
            <p className="mt-6 max-w-[44ch] text-lead text-chalk/85">
              Tell us where you are — ideating, building or marketing. You&rsquo;ll get a scoped
              quote, a shareable brief and a plan with dates.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <Button href="/start" variant="solid">
              Request a quote <span aria-hidden>→</span>
            </Button>
            <Button
              href="/teardown"
              variant="outline"
              className="border-chalk text-chalk before:bg-ink hover:border-ink"
            >
              Get a free teardown
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}

function CaseLoading() {
  return (
    <>
      <section className="on-dark min-h-[70svh] bg-ink px-pad pb-16 pt-[calc(var(--nav-h)+48px)] text-chalk">
        <p className="eyebrow text-ash">Build log</p>
        <p className="mt-6 max-w-[12ch] font-display text-[clamp(52px,9vw,150px)] uppercase leading-[0.84] text-chalk">
          Loading the build…
        </p>
      </section>
      <section className="bg-bone px-pad py-section text-ink">
        <div className="h-64 animate-pulse rounded-frame border border-line bg-chalk" />
      </section>
    </>
  );
}
