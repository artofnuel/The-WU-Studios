"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import { LinkArrow } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import { ProjectFrame } from "@/components/work/ProjectVisual";
import type { Project } from "@/lib/content/types";
import { cn } from "@/lib/utils";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * (01) Selected builds — ink, native swipe rail with previous/next buttons (foundation §6.2 #4).
 */
export function SelectedBuilds({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");
  const count = projects.length;

  const cards = () =>
    Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-reel-card]") ?? []);

  const updateFromScroll = () => {
    const track = trackRef.current;
    const first = cards()[0];
    if (!track || !first) return;
    const atStart = track.scrollLeft <= 4;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    setEdge(atStart ? "start" : atEnd ? "end" : null);
    if (atEnd) return setActive(count - 1);
    // The card nearest the left padding is the current one.
    const offsets = cards().map((card) =>
      Math.abs(card.offsetLeft - first.offsetLeft - track.scrollLeft),
    );
    setActive(offsets.indexOf(Math.min(...offsets)));
  };

  // Previous/next, for a plain mouse that can't scroll sideways. Smoothness comes from CSS.
  const step = (direction: 1 | -1) => {
    const [first, second] = cards();
    const distance = first && second ? second.offsetLeft - first.offsetLeft : 0;
    trackRef.current?.scrollBy({ left: direction * distance });
  };

  if (count === 0) return null;

  return (
    <section
      id="builds"
      aria-label="Selected builds"
      className="on-dark relative overflow-hidden border-y border-line-l bg-ink text-chalk"
    >
      <div className="flex min-h-[100svh] flex-col justify-center py-8">
        <div className="px-pad">
          <SectionHead
            tone="on-dark"
            index="01"
            label="Selected builds"
            meta={
              <>
                <span aria-live="polite">
                  <span className="text-lime">{pad(active + 1)}</span> / {pad(count)}
                </span>
                <span className="hidden sm:inline">Swipe or scroll sideways</span>
              </>
            }
          />
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
            <h2 className="font-display text-[clamp(36px,4.4vw,72px)] uppercase leading-[0.9] text-chalk">
              Built to be{" "}
              <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
                seen.
              </em>
            </h2>
            <div>
              <p className="max-w-[46ch] text-[15px] leading-[1.6] text-chalk/75">
                Platforms, stores, brands and nonprofits. Every one is live — click through and
                judge for yourself.
              </p>
              <div className="mt-4 flex min-h-11 items-center justify-between gap-6">
                <LinkArrow href="/work" className="text-chalk">
                  See the work
                </LinkArrow>
                <div className="hidden gap-2 sm:flex">
                  {([-1, 1] as const).map((direction) => {
                    const done = edge === (direction === -1 ? "start" : "end");
                    return (
                      <button
                        key={direction}
                        type="button"
                        aria-label={direction === -1 ? "Previous build" : "Next build"}
                        aria-disabled={done}
                        onClick={() => step(direction)}
                        className={cn(
                          "inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-l text-chalk transition-colors",
                          done ? "cursor-default opacity-40" : "cursor-pointer hover:border-lime hover:text-lime",
                        )}
                      >
                        <span aria-hidden>{direction === -1 ? "←" : "→"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reel track */}
        <div
          ref={trackRef}
          onScroll={updateFromScroll}
          className="reel-track no-scrollbar relative flex w-full scroll-smooth scroll-px-pad items-start gap-[clamp(18px,3vw,48px)] px-pad pt-10"
        >
          {projects.map((project, i) => {
            const metric = project.metrics[0];
            return (
              <article
                key={project._id}
                data-reel-card
                className="w-[min(60vw,760px,64vh)] shrink-0 snap-center max-lock:w-[84vw] lock:snap-start"
              >
                <div className="relative">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -left-2 -top-9 select-none font-display text-[clamp(60px,6.4vw,112px)] leading-none text-chalk/[0.07]"
                  >
                    {pad(i + 1)}
                  </span>
                  <ProjectFrame
                    project={project}
                    className="relative transition-transform duration-500 ease-brand-out hover:-translate-y-1.5"
                    sizes="(min-width: 900px) 50vw, 84vw"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-line-l pt-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-lime">
                        {pad(i + 1)}
                      </span>
                      <h3 className="font-display text-[clamp(26px,3vw,48px)] uppercase leading-[0.9] text-chalk">
                        {project.title}
                      </h3>
                      {metric ? (
                        <Chip tone="lime" className="h-7 px-3 text-[10px]">
                          {metric.value} {metric.label}
                        </Chip>
                      ) : (
                        <Chip tone="outline-light" className="h-7 gap-1.5 px-3 text-[10px] text-chalk">
                          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime" />
                          Live
                        </Chip>
                      )}
                    </div>
                    <p className="mt-2 font-mono text-[11px] font-medium uppercase leading-relaxed tracking-[0.1em] text-ash">
                      {project.client} · {project.type} · {project.year}
                    </p>
                    <p className="mt-1 line-clamp-1 font-body text-[14px] text-chalk/75">
                      {project.tagline}
                    </p>
                  </div>

                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-flex shrink-0 items-center gap-2 border-b-[1.5px] border-lime pb-1 font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.1em] text-lime no-underline transition-opacity hover:opacity-75"
                  >
                    Read the build log
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}

          {/* End panel → full index */}
          <Link
            href="/work"
            className="group flex w-[min(38vw,420px,46vh)] shrink-0 snap-center flex-col lock:snap-start justify-between rounded-frame border border-line-l bg-ink-2 p-[clamp(18px,2vw,30px)] aspect-[4/3] no-underline transition-colors duration-300 hover:border-lime max-lock:w-[70vw]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                The full index
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-lime">
                {pad(count)} builds
              </span>
            </div>
            <div>
              <p className="font-display text-[clamp(28px,3vw,46px)] uppercase leading-[0.9] text-chalk">
                See every{" "}
                <em className="font-cond font-extrabold lowercase italic text-lime">build.</em>
              </p>
              <span className="mt-4 inline-flex items-center gap-2 font-body text-[11px] font-extrabold uppercase tracking-[0.1em] text-lime">
                Open the index
                <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>

          <div aria-hidden className="w-pad shrink-0" />
        </div>
      </div>
    </section>
  );
}
