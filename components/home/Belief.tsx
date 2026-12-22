import Link from "next/link";

import { ScrubText } from "@/components/home/ScrubText";
import { SectionHead } from "@/components/ui/Eyebrow";
import { ProjectFrame } from "@/components/work/ProjectVisual";
import type { Project } from "@/lib/content/types";

const trio = [
  {
    number: "01",
    title: "Start",
    copy: "Not live yet? We'll take you from idea to a site you're proud to send.",
  },
  {
    number: "02",
    title: "Fix",
    copy: "Live but leaking? We find what's costing you customers and repair it.",
  },
  {
    number: "03",
    title: "Grow",
    copy: "Working, but flat? We add search, content and conversion work that compounds.",
  },
] as const;

/**
 * (01) The belief — bone (foundation §6.2 #3).
 * Scrubbed statement, Lovenvows frame, the Emmanuel note and the Start/Fix/Grow trio.
 */
export function Belief({ project }: { project: Project | null }) {
  return (
    <section id="belief" className="bg-bone px-pad py-section text-ink">
      <SectionHead
        tone="on-light"
        index="01"
        label="The belief"
        meta={<span className="hidden sm:inline">With Us is With You</span>}
      />

      <ScrubText
        className="mt-8 font-display text-[clamp(38px,6.4vw,118px)] uppercase leading-[0.9] tracking-[-0.005em] text-ink"
        segments={[
          { text: "Most small brands don't have a marketing problem." },
          {
            text: "They have a foundation problem.",
            className:
              "font-cond font-extrabold lowercase italic tracking-normal text-indigo",
          },
        ]}
      />

      <div className="mt-12 grid gap-x-[clamp(28px,5vw,80px)] gap-y-12 lg:grid-cols-[1.12fr_0.88fr]">
        {/* Left — a live build in a browser frame */}
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+28px)] lg:self-start">
          {project ? (
            <ProjectFrame project={project} sizes="(min-width: 1024px) 55vw, 92vw" />
          ) : null}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            <p className="meta text-smoke">
              {project ? `${project.title} · ${project.type} · live` : "Live work"}
            </p>
            {project ? (
              <Link
                href={`/work/${project.slug}`}
                className="meta text-indigo no-underline transition-opacity hover:opacity-70"
              >
                Open the build log →
              </Link>
            ) : null}
          </div>

          {/* Trio — Start / Fix / Grow */}
          <div className="mt-10 grid gap-px overflow-hidden rounded-frame border border-line bg-line sm:grid-cols-3">
            {trio.map((card) => (
              <article key={card.number} className="flex flex-col bg-chalk p-[clamp(16px,1.8vw,22px)]">
                <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-indigo">
                  ({card.number})
                </span>
                <h3 className="mt-3 font-display text-[clamp(26px,2.6vw,38px)] uppercase leading-[0.9] text-ink">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.55] text-smoke">{card.copy}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Right — manifesto copy + the name */}
        <div className="flex flex-col gap-5 text-lead text-ink/80">
          <p>
            A site that loads slowly. A checkout that asks too much. A brand that looks like
            everyone else&rsquo;s. No amount of ads fixes that.
          </p>
          <p>
            So we start with the foundation — clear positioning, a fast site, a store that sells,
            content that keeps moving — and we stay through the messy middle, the launch, and the
            months after.
          </p>

          <div className="rounded-frame border border-line bg-chalk p-[clamp(20px,2.6vw,32px)]">
            <p className="eyebrow text-smoke">
              <span className="mr-2 text-indigo">Why &ldquo;WU&rdquo;</span>
            </p>
            <p className="mt-3 font-display text-[clamp(26px,2.8vw,40px)] uppercase leading-[0.95] text-ink">
              WU is short for With Us.
            </p>
            <p className="mt-3 text-[15px] leading-[1.65] text-smoke">
              It comes from Emmanuel — <em className="text-ink">God with us.</em> Not a slogan on a
              wall: a way of working. He didn&rsquo;t leave us to figure it out alone, and we
              won&rsquo;t leave you alone in yours.
            </p>
          </div>

          <p className="text-[15px] leading-[1.65] text-smoke">
            That&rsquo;s the whole offer, really: someone senior in your corner from the first call
            to long after launch — strategy, build, management and growth under one roof.
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
            <Link
              href="/studio"
              className="border-b-[1.5px] border-ink pb-1 font-body text-xs font-extrabold uppercase leading-none tracking-[0.1em] text-ink no-underline transition-colors hover:border-indigo hover:text-indigo"
            >
              Meet the studio →
            </Link>
            <Link
              href="/services"
              className="border-b-[1.5px] border-ink pb-1 font-body text-xs font-extrabold uppercase leading-none tracking-[0.1em] text-ink no-underline transition-colors hover:border-indigo hover:text-indigo"
            >
              See the three packages →
            </Link>
          </div>
        </div>
      </div>

      {/* Closing line of the manifesto */}
      <p className="mt-16 border-t border-line pt-8 font-display text-[clamp(30px,4.6vw,80px)] uppercase leading-[0.94] text-ink">
        With Us is With You,{" "}
        <em className="font-cond font-extrabold lowercase italic tracking-normal text-indigo">
          every step of the way.
        </em>
      </p>
    </section>
  );
}
