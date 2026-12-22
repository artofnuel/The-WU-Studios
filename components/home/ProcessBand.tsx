"use client";

import { useRef } from "react";
import Link from "next/link";

import { SectionHead } from "@/components/ui/Eyebrow";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const steps = [
  {
    number: "01",
    title: "Teardown",
    timing: "Week 1",
    copy: "A call and a look under the hood: goals, audience, analytics, what's broken, what's worth keeping.",
  },
  {
    number: "02",
    title: "Blueprint",
    timing: "Weeks 1–2",
    copy: "Scope, sitemap, wireframes and a fixed quote. You know exactly what you're getting and when.",
  },
  {
    number: "03",
    title: "Build",
    timing: "Weeks 2–6",
    copy: "Design and development in weekly drops. You review in the browser, not a PDF.",
  },
  {
    number: "04",
    title: "Launch",
    timing: "Launch week",
    copy: "QA across devices, SEO basics, analytics, redirects, and a handover you can actually use.",
  },
  {
    number: "05",
    title: "Grow",
    timing: "Ongoing",
    copy: "Optional retainer: content, CRO, SEO and support. We keep the site earning after launch.",
  },
] as const;

/**
 * How a build runs — ink-2 slim band (foundation §6.2 #8).
 * Connector line draws left → right on scroll; steps fade in sequence.
 */
export function ProcessBand() {
  const scope = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const line = lineRef.current;
        const list = listRef.current;
        if (!line || !list) return;

        const stepsEls = list.querySelectorAll<HTMLElement>("[data-step]");

        gsap.set(line, { scaleX: 0 });
        gsap.to(line, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 82%",
            end: "bottom 62%",
            scrub: 0.4,
          },
        });

        gsap.from(stepsEls, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: {
            trigger: list,
            start: "top 80%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="process"
      className="on-dark relative overflow-hidden border-t border-line-l bg-ink-2 px-pad py-[clamp(56px,7vw,112px)] text-chalk"
    >
      <SectionHead
        tone="on-dark"
        label="How a build runs"
        meta={
          <>
            <span>5 steps</span>
            <span className="hidden sm:inline">Weekly drops · one thread</span>
          </>
        }
      />

      <div className="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 className="font-display text-[clamp(32px,4.4vw,72px)] uppercase leading-[0.9] text-chalk">
          No mystery.{" "}
          <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
            Here&rsquo;s how it runs.
          </em>
        </h2>
        <Link
          href="/process"
          className="group inline-flex items-center gap-2 border-b-[1.5px] border-lime pb-1 font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.1em] text-lime no-underline transition-opacity hover:opacity-75"
        >
          See the full process
          <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>

      <ol ref={listRef} className="relative mt-10 grid gap-8 md:grid-cols-5 md:gap-6">
        {/* Connector */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[5px] hidden h-px bg-line-l md:block"
        >
          <div ref={lineRef} className="h-full w-full origin-left bg-lime" />
        </div>

        {steps.map((step) => (
          <li key={step.number} data-step className="relative border-t border-line-l pt-5 md:border-t-0 md:pt-0">
            <span
              aria-hidden
              className="relative z-10 hidden h-[11px] w-[11px] rounded-full border-2 border-lime bg-ink-2 md:block"
            />
            <div className="md:mt-5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-lime">
                  {step.number}
                </span>
                <h3 className="font-display text-[clamp(24px,2.4vw,38px)] uppercase leading-[0.92] text-chalk">
                  {step.title}
                </h3>
              </div>
              <p className="mt-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ash">
                {step.timing}
              </p>
              <p className="mt-3 max-w-[34ch] text-[13px] leading-[1.6] text-chalk/70">
                {step.copy}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
