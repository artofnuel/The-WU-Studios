"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Eyebrow";
import { PreviewMock } from "@/components/ui/ProjectPreview";
import type { Project } from "@/lib/content/types";
import { previewSlugFor } from "@/components/work/ProjectVisual";
import { site } from "@/lib/site";

const rules = [
  {
    number: "01",
    title: "Speed",
    copy: "Loads before they leave.",
    meta: "Example: 4.8s → 1.1s",
  },
  {
    number: "02",
    title: "Clarity",
    copy: "One message, one action, above the fold.",
    meta: "First screen",
  },
  {
    number: "03",
    title: "Conversion",
    copy: "A checkout that doesn't ask twice.",
    meta: "Fewer steps",
  },
  {
    number: "04",
    title: "Search",
    copy: "Found for what people actually type.",
    meta: "Technical + local SEO",
  },
] as const;

type Mode = "lens" | "drag" | "static";

/**
 * (03) The fix — indigo, 100svh signature section (foundation §6.2 #6).
 * Desktop: idle figure-eight drift, lens follows pointer (lerp), four rules
 * auto-advance until interaction. Touch: draggable before/after divider.
 * Reduced motion: static crop with a before/after toggle.
 *
 * Honesty: the "before" is an illustrative muted wireframe; the "after" is the
 * real Lovenvows crop. No client's old site is ever faked.
 */
export function TheFix({ project }: { project: Project | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const freeRef = useRef(true);
  const draggingRef = useRef(false);

  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [mode, setMode] = useState<Mode>("lens");
  const [staticView, setStaticView] = useState<"before" | "after">("after");

  const slug = previewSlugFor(project?.slug ?? "lovenvows");
  const cover = project?.cover?.url ? project.cover : null;
  const caseHref = `/work/${project?.slug ?? "lovenvows"}`;

  /* Pick interaction mode from the user's device + motion preference */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const sync = () => {
      if (reduce.matches) setMode("static");
      else if (coarse.matches) setMode("drag");
      else setMode("lens");
    };
    sync();
    reduce.addEventListener("change", sync);
    coarse.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      coarse.removeEventListener("change", sync);
    };
  }, []);

  /* Auto-advance the four rules (lens mode only, until the user interacts) */
  useEffect(() => {
    if (!autoPlay || mode !== "lens") return;
    const id = window.setInterval(() => {
      setActive((index) => (index + 1) % rules.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [autoPlay, mode]);

  /* Lens animation loop: idle drift (figure-eight) or pointer following */
  useEffect(() => {
    if (mode !== "lens") return;
    const stage = stageRef.current;
    if (!stage) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const t = (now - start) / 1000;
        if (freeRef.current) {
          // Idle figure-eight behind a faint drift
          targetRef.current = {
            x: rect.width / 2 + Math.sin(t * 0.55) * rect.width * 0.24,
            y: rect.height / 2 + Math.sin(t * 1.1) * rect.height * 0.16,
          };
        }
        const cur = currentRef.current;
        const target = targetRef.current;
        cur.x += (target.x - cur.x) * 0.1;
        cur.y += (target.y - cur.y) * 0.1;
        stage.style.setProperty("--lx", `${cur.x.toFixed(1)}px`);
        stage.style.setProperty("--ly", `${cur.y.toFixed(1)}px`);
      }
      raf = requestAnimationFrame(tick);
    };

    // Snap the lens to the centre before the first frame so it never flashes at 0,0
    const initial = stage.getBoundingClientRect();
    currentRef.current = { x: initial.width / 2, y: initial.height / 2 };
    targetRef.current = { ...currentRef.current };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  const stopAuto = () => {
    freeRef.current = false;
    setAutoPlay(false);
  };

  const onStagePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (mode === "lens") {
      stopAuto();
      const rect = event.currentTarget.getBoundingClientRect();
      targetRef.current = {
        x: Math.min(rect.width, Math.max(0, event.clientX - rect.left)),
        y: Math.min(rect.height, Math.max(0, event.clientY - rect.top)),
      };
      return;
    }
    if (mode === "drag" && draggingRef.current) {
      updateSplit(event.clientX);
    }
  };

  const updateSplit = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const pct = Math.min(94, Math.max(6, ((clientX - rect.left) / rect.width) * 100));
    stage.style.setProperty("--split", `${pct}%`);
  };

  const onStagePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (mode === "lens") {
      stopAuto();
      return;
    }
    if (mode !== "drag") return;
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updateSplit(event.clientX);
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  const afterClip =
    mode === "lens"
      ? "circle(var(--lens-r) at var(--lx) var(--ly))"
      : mode === "drag"
        ? "inset(0 0 0 var(--split))"
        : staticView === "after"
          ? "none"
          : "inset(100% 0 0 0)";
  const beforeHidden = mode === "static" && staticView === "after";

  return (
    <section
      ref={sectionRef}
      id="fix"
      className="on-dark relative isolate overflow-hidden bg-indigo px-pad py-section text-chalk lg:flex lg:min-h-[100svh] lg:items-center"
    >
      <div aria-hidden className="gridlines pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[14%] top-[10%] h-[48vw] w-[48vw] rounded-full bg-[radial-gradient(circle,rgba(200,242,78,0.16)_0%,transparent_66%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[20%] -right-[10%] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(35,35,201,0.55)_0%,transparent_68%)]"
      />

      <div className="relative grid w-full items-center gap-x-[clamp(32px,5vw,88px)] gap-y-12 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left — argument + rules */}
        <div>
          <SectionHead tone="on-indigo" index="02" label="The fix" meta="Four places sites leak" />

          <h2 className="mt-7 font-display text-[clamp(44px,6vw,108px)] uppercase leading-[0.86] tracking-[-0.005em] text-chalk">
            Look closer at
            <br />
            <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
              the fix.
            </em>
          </h2>

          <p className="mt-5 max-w-[42ch] text-lead text-chalk/85">
            Most sites lose customers in four places. Want to know where yours does? We&rsquo;ll look
            for free.
          </p>
          <div className="mt-7">
            <Button href={site.navCta.href} variant="solid">
              {site.navCta.label}
            </Button>
          </div>

          <ul className="mt-8 border-t border-chalk/20" aria-label="The four fixes">
            {rules.map((rule, i) => {
              const isActive = active === i;
              return (
                <li key={rule.number} className="border-b border-chalk/20">
                  <button
                    type="button"
                    onClick={() => {
                      stopAuto();
                      setActive(i);
                    }}
                    aria-pressed={isActive}
                    className="group relative block w-full cursor-pointer py-4 text-left sm:py-[18px]"
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-y-0 left-0 w-[3px] origin-top rounded-full bg-lime transition-transform duration-400 ease-brand-out ${
                        isActive ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pl-4 sm:pl-5">
                      <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-lime">
                        {rule.number}
                      </span>
                      <span
                        className={`font-display text-[clamp(24px,2.6vw,40px)] uppercase leading-none transition-colors duration-300 ${
                          isActive ? "text-lime" : "text-chalk group-hover:text-lime"
                        }`}
                      >
                        {rule.title}
                      </span>
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-chalk/60 sm:ml-auto">
                        {rule.meta}
                      </span>
                    </span>
                    <span
                      className={`mt-1.5 block max-w-[46ch] pl-4 text-[14px] leading-[1.55] transition-colors duration-300 sm:pl-5 ${
                        isActive ? "text-chalk" : "text-chalk/70"
                      }`}
                    >
                      {rule.copy}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right — the lens stage */}
        <div>
          <div
            ref={stageRef}
            role="img"
            aria-label={`Before and after comparison: illustrative muted wireframe revealed as a full-colour ${project?.title ?? "Lovenvows"} site.`}
            data-mode={mode}
            onPointerMove={onStagePointerMove}
            onPointerDown={onStagePointerDown}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={(event) => {
              if (mode === "lens" && event.pointerType === "mouse") {
                // Keep the last lens position where the pointer left.
              }
              if (mode === "drag") endDrag();
            }}
            style={
              {
                "--lens-r": "clamp(80px, 9.4vw, 144px)",
                "--lx": "50%",
                "--ly": "50%",
                "--split": "55%",
              } as React.CSSProperties
            }
            className={`relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-frame border border-chalk/30 bg-ink shadow-frame sm:aspect-[5/4] ${
              mode === "lens" ? "cursor-crosshair" : mode === "drag" ? "cursor-ew-resize" : ""
            }`}
          >
            {/* BEFORE — illustrative muted wireframe with halftone dots */}
            <div
              aria-hidden
              className={`absolute inset-0 transition-opacity duration-300 ${beforeHidden ? "opacity-0" : "opacity-100"}`}
            >
              <PreviewMock
                slug={slug}
                className="grayscale contrast-[0.85] brightness-[0.62] saturate-0"
              />
              <div className="absolute inset-0 bg-ink/30" />
              <div className="absolute inset-0 bg-[radial-gradient(rgba(250,249,244,0.34)_1px,transparent_1.3px)] bg-[length:6px_6px] opacity-70" />
            </div>

            {/* AFTER — real crop, clipped to lens or split */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ clipPath: afterClip, WebkitClipPath: afterClip }}
            >
              {cover ? (
                <Image
                  src={cover.url}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 92vw"
                  className="object-cover object-left-top"
                />
              ) : (
                <PreviewMock slug={slug} className="saturate-[1.12]" />
              )}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(250,249,244,0.16)_1px,transparent_1.2px)] bg-[length:7px_7px] opacity-30" />
            </div>

            {/* Corner labels */}
            <span
              className={`pointer-events-none absolute left-3 top-3 z-30 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-chalk backdrop-blur-sm transition-opacity duration-300 ${
                beforeHidden ? "opacity-0" : "opacity-100"
              }`}
            >
              Before · illustrative
            </span>
            <span
              className={`pointer-events-none absolute right-3 top-3 z-30 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-lime backdrop-blur-sm transition-opacity duration-300 ${
                mode === "static" && staticView === "before" ? "opacity-0" : "opacity-100"
              }`}
            >
              After<span className="hidden sm:inline">&nbsp;· real {project?.title ?? "Lovenvows"} crop</span>
            </span>

            {/* Lens ring */}
            {mode === "lens" ? (
              <div
                aria-hidden
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-lime"
                style={{
                  left: "var(--lx)",
                  top: "var(--ly)",
                  width: "calc(var(--lens-r) * 2)",
                  height: "calc(var(--lens-r) * 2)",
                  boxShadow:
                    "0 0 0 1px rgba(15,16,19,0.55), inset 0 0 0 1px rgba(15,16,19,0.35), 0 24px 60px rgba(15,16,19,0.4)",
                }}
              >
                <span className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-ink/90 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-lime">
                  After
                </span>
                <span className="absolute bottom-4 left-1/2 h-px w-5 -translate-x-1/2 bg-lime/80" />
                <span className="absolute left-4 top-1/2 h-5 w-px -translate-y-1/2 bg-lime/80" />
              </div>
            ) : null}

            {/* Drag divider handle */}
            {mode === "drag" ? (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-20"
                style={{ left: "var(--split)" }}
              >
                <div className="absolute inset-y-0 -left-px w-[3px] bg-lime shadow-[0_0_24px_rgba(15,16,19,0.45)]" />
                <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-lime bg-ink text-lime shadow-frame">
                  <span className="font-mono text-[13px] leading-none">↔</span>
                </div>
              </div>
            ) : null}
          </div>

          {/* Stage caption + controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-chalk/20 pt-3">
            <p className="meta max-w-[36ch] text-chalk/80" aria-live="polite">
              {mode === "drag"
                ? "Drag the line to compare before and after."
                : mode === "static"
                  ? "Motion reduced — switch between the two."
                  : "Move through the lens to see the fix."}
            </p>

            {mode === "static" ? (
              <div className="flex items-center gap-2" role="group" aria-label="Compare before and after">
                {(["before", "after"] as const).map((view) => (
                  <button
                    key={view}
                    type="button"
                    aria-pressed={staticView === view}
                    onClick={() => setStaticView(view)}
                    className={`inline-flex h-9 cursor-pointer items-center rounded-full border px-4 font-mono text-[10px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 ${
                      staticView === view
                        ? "border-lime bg-lime text-ink"
                        : "border-chalk/40 text-chalk hover:border-lime hover:text-lime"
                    }`}
                  >
                    {view}
                  </button>
                ))}
              </div>
            ) : (
              <Link
                href={caseHref}
                className="meta text-lime no-underline transition-opacity hover:opacity-70"
              >
                Read the {project?.title ?? "Lovenvows"} build log →
              </Link>
            )}
          </div>

          <p className="mt-3 font-mono text-[9px] font-medium uppercase leading-relaxed tracking-[0.1em] text-chalk/55">
            Illustrative before / live after crop — we never fake a client&rsquo;s old site.
          </p>
        </div>
      </div>
    </section>
  );
}
