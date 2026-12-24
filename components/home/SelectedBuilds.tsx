"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import { Chip } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import { ProjectFrame } from "@/components/work/ProjectVisual";
import type { Project } from "@/lib/content/types";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * (02) Selected builds — ink, pinned horizontal reel (foundation §6.2 #4).
 * Desktop with motion allowed: pinned + scrubbed. Otherwise: native swipe rail.
 */
export function SelectedBuilds({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = projects.length;

  const updateFromRects = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-reel-card]"));
    if (!cards.length) return;
    const center = window.innerWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const dist = Math.abs(rect.left + rect.width / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
        section.dataset.pinned = "true";
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const updateFromProgress = (progress: number) => {
          setActive(Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1)))));
        };

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateFromProgress(self.progress),
            onRefresh: (self) => updateFromProgress(self.progress),
          },
        });

        updateFromProgress(0);

        return () => {
          delete section.dataset.pinned;
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
          setActive(0);
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [count] },
  );

  if (count === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="builds"
      aria-label="Selected builds"
      className="on-dark relative overflow-hidden border-y border-line-l bg-ink text-chalk"
    >
      <div className="flex min-h-[100svh] flex-col justify-center py-8">
        <div className="px-pad">
          <SectionHead
            tone="on-dark"
            index="02"
            label="Selected builds"
            meta={
              <>
                <span aria-live="polite">
                  <span className="text-lime">{pad(active + 1)}</span> / {pad(count)}
                </span>
                <span className="hidden sm:inline">Scroll to explore</span>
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
            <p className="max-w-[46ch] text-[15px] leading-[1.6] text-chalk/75">
              Platforms, stores, brands and nonprofits. Every one is live — click through and
              judge for yourself.
            </p>
          </div>
        </div>

        {/* Reel track — native swipe rail below 900px / reduced motion, pinned scrub on desktop */}
        <div
          ref={trackRef}
          onScroll={updateFromRects}
          className="reel-track no-scrollbar mt-7 flex w-full items-start gap-[clamp(18px,3vw,48px)] px-pad will-change-transform"
        >
          {projects.map((project, i) => {
            const metric = project.metrics[0];
            return (
              <article
                key={project._id}
                data-reel-card
                className="w-[min(60vw,760px,64vh)] shrink-0 snap-center max-lock:w-[84vw]"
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
            className="group flex w-[min(38vw,420px,46vh)] shrink-0 snap-center flex-col justify-between rounded-frame border border-line-l bg-ink-2 p-[clamp(18px,2vw,30px)] aspect-[4/3] no-underline transition-colors duration-300 hover:border-lime max-lock:w-[70vw]"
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
