"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import { DetailTile, detailLabelFor } from "@/components/work/ProjectVisual";
import type { Project } from "@/lib/content/types";
import { cn } from "@/lib/utils";

type Tile =
  | { kind: "project"; slug: string; label: string; index: string }
  | { kind: "word"; word: string; tone: "indigo" | "lime" | "ink" | "bone" };

const ROWS: Tile[][] = [
  [
    { kind: "project", slug: "lovenvows", label: detailLabelFor("lovenvows", 0), index: "01" },
    { kind: "word", word: "Speed", tone: "indigo" },
    { kind: "project", slug: "lamide-johnson", label: detailLabelFor("lamide-johnson", 0), index: "02" },
    { kind: "word", word: "Clarity", tone: "lime" },
    { kind: "project", slug: "nf-aware-nigeria", label: detailLabelFor("nf-aware-nigeria", 0), index: "03" },
    { kind: "word", word: "Launch", tone: "bone" },
    { kind: "project", slug: "lovenvows", label: detailLabelFor("lovenvows", 1), index: "01" },
    { kind: "word", word: "Stores", tone: "ink" },
  ],
  [
    { kind: "word", word: "SEO", tone: "lime" },
    { kind: "project", slug: "nf-aware-nigeria", label: detailLabelFor("nf-aware-nigeria", 1), index: "03" },
    { kind: "word", word: "Checkout", tone: "ink" },
    { kind: "project", slug: "lovenvows", label: detailLabelFor("lovenvows", 2), index: "01" },
    { kind: "word", word: "Grow", tone: "indigo" },
    { kind: "project", slug: "lamide-johnson", label: detailLabelFor("lamide-johnson", 1), index: "02" },
    { kind: "word", word: "Email", tone: "bone" },
    { kind: "project", slug: "nf-aware-nigeria", label: detailLabelFor("nf-aware-nigeria", 2), index: "03" },
  ],
  [
    { kind: "project", slug: "lamide-johnson", label: detailLabelFor("lamide-johnson", 2), index: "02" },
    { kind: "word", word: "Conversion", tone: "indigo" },
    { kind: "project", slug: "nf-aware-nigeria", label: detailLabelFor("nf-aware-nigeria", 3), index: "03" },
    { kind: "word", word: "Proof", tone: "lime" },
    { kind: "project", slug: "lovenvows", label: detailLabelFor("lovenvows", 3), index: "01" },
    { kind: "word", word: "Content", tone: "bone" },
    { kind: "project", slug: "lovenvows", label: detailLabelFor("lovenvows", 0), index: "01" },
    { kind: "word", word: "Measure", tone: "ink" },
  ],
];

const WORD_TONES: Record<"indigo" | "lime" | "ink" | "bone", string> = {
  indigo: "bg-indigo text-chalk border-indigo",
  lime: "bg-lime text-ink border-lime",
  ink: "bg-ink-2 text-chalk border-line-l",
  bone: "bg-bone text-ink border-bone",
};

function tileHref(slug: string) {
  return `/work/${slug}`;
}

function WallTile({ tile, onNavigate }: { tile: Tile; onNavigate: (event: React.MouseEvent) => void }) {
  if (tile.kind === "project") {
    return (
      <Link
        href={tileHref(tile.slug)}
        onClick={onNavigate}
        draggable={false}
        className="group block aspect-[4/3] w-[clamp(150px,15.5vw,236px)] shrink-0 no-underline transition-transform duration-400 ease-brand-out hover:-translate-y-1.5"
      >
        <DetailTile
          slug={tile.slug}
          label={tile.label}
          index={tile.index}
          className="h-full min-h-0! w-full transition-[filter] duration-400 group-hover:brightness-105"
        />
      </Link>
    );
  }

  return (
    <div
      className={cn(
        "flex aspect-[4/3] w-[clamp(150px,15.5vw,236px)] shrink-0 flex-col items-center justify-center gap-2 rounded-[12px] border px-4 text-center transition-transform duration-400 ease-brand-out hover:-translate-y-1.5",
        WORD_TONES[tile.tone],
      )}
    >
      <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] opacity-60">
        WU / build
      </span>
      <span className="font-display text-[clamp(24px,2.5vw,38px)] uppercase leading-[0.9]">
        {tile.word}
      </span>
    </div>
  );
}

/**
 * (06) The wall — ink, 100svh draggable field (foundation §6.2 #10).
 * Three drifting rows of live-work crops and type tiles. Drag adds velocity with
 * damping; tiles skew while moving; click opens the case only if not dragged.
 * Reduced motion: a plain horizontal rail of tiles, no drift.
 */
export function TheWall({ projects }: { projects: Project[] }) {
  void projects;
  const sectionRef = useRef<HTMLElement>(null);
  const rowsWrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const badgeRef = useRef<HTMLDivElement>(null);

  const motion = useRef({
    dragging: false,
    moved: 0,
    lastX: 0,
    lastY: 0,
    dxPending: 0,
    dyPending: 0,
    vx: 0,
    y: 0,
    offsets: [0, 0, 0] as number[],
    periods: [0, 0, 0] as number[],
    started: false,
  }).current;

  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  /* Drift + drag loop */
  useEffect(() => {
    if (reduced) return;
    const rows = rowRefs.current.filter((row): row is HTMLDivElement => Boolean(row));
    const wrap = rowsWrapRef.current;
    if (!rows.length || !wrap) return;

    const speeds = [0.32, -0.2, 0.26];
    const phases = [0, 0.37, 0.7];
    motion.offsets = [0, 0, 0];
    motion.periods = [0, 0, 0];
    motion.y = 0;
    motion.vx = 0;

    let raf = 0;
    const tick = () => {
      const pendingX = motion.dxPending;
      const pendingY = motion.dyPending;
      motion.dxPending = 0;
      motion.dyPending = 0;

      if (pendingY) motion.y = Math.max(-90, Math.min(90, motion.y + pendingY));
      if (pendingX) {
        for (let i = 0; i < rows.length; i += 1) motion.offsets[i]! += pendingX;
      }

      if (!motion.dragging) {
        motion.vx *= 0.93;
        if (Math.abs(motion.vx) < 0.04) motion.vx = 0;
        motion.y += (0 - motion.y) * 0.05;
      }

      const skew = Math.max(-8, Math.min(8, motion.vx * 0.45));
      let measured = true;

      for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i]!;
        if (!motion.periods[i]) {
          const sets = row.querySelectorAll<HTMLElement>("[data-wall-set]");
          if (sets.length >= 2) {
            const period =
              sets[1]!.getBoundingClientRect().left - sets[0]!.getBoundingClientRect().left;
            if (period > 0) {
              motion.periods[i] = period;
              motion.offsets[i] = phaseAt(phases[i]!) * period;
            }
          }
        }
        const period = motion.periods[i] ?? 0;
        if (!period) {
          measured = false;
          continue;
        }
        if (!motion.dragging) motion.offsets[i]! += speeds[i]! + motion.vx;
        const wrapped = ((motion.offsets[i]! % period) + period) % period;
        row.style.transform = `translate3d(${-wrapped.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      }

      wrap.style.transform = `translate3d(0, ${motion.y.toFixed(2)}px, 0)`;
      void measured;
      raf = requestAnimationFrame(tick);
    };

    function phaseAt(phase: number) {
      return phase;
    }

    raf = requestAnimationFrame(tick);

    const onResize = () => {
      motion.periods = [0, 0, 0];
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      for (const row of rows) row.style.transform = "";
      wrap.style.transform = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const cleanupRef = useRef<(() => void) | null>(null);
  useEffect(() => () => cleanupRef.current?.(), []);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (reduced) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      motion.dragging = true;
      motion.moved = 0;
      motion.lastX = event.clientX;
      motion.lastY = event.clientY;
      motion.vx = 0;

      const onMove = (move: PointerEvent) => {
        const dx = move.clientX - motion.lastX;
        const dy = move.clientY - motion.lastY;
        motion.lastX = move.clientX;
        motion.lastY = move.clientY;
        motion.moved += Math.abs(dx) + Math.abs(dy);
        motion.dxPending += dx;
        motion.dyPending += dy;
        if (move.pointerType === "mouse") motion.vx = dx * 0.55 + motion.vx * 0.45;
      };
      const onUp = () => {
        motion.dragging = false;
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        cleanupRef.current = null;
        // Let the click event (which fires right after pointerup) read `moved` first.
        window.setTimeout(() => {
          motion.moved = 0;
        }, 0);
      };

      cleanupRef.current?.();
      cleanupRef.current = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    },
    [motion, reduced],
  );

  const onNavigate = useCallback(
    (event: React.MouseEvent) => {
      if (motion.moved > 8) event.preventDefault();
    },
    [motion],
  );

  const onBadgeMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    const badge = badgeRef.current;
    if (!badge || event.pointerType !== "mouse") return;
    badge.style.opacity = "1";
    badge.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
  }, []);

  const onBadgeLeave = useCallback(() => {
    const badge = badgeRef.current;
    if (badge) badge.style.opacity = "0";
  }, []);

  const titleBlock = (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-pad text-center",
        reduced ? "text-chalk" : "mix-blend-difference",
      )}
    >
      <p className="eyebrow text-chalk">(06) The wall — {reduced ? "scroll to explore" : "drag to explore"}</p>
      <h2 className="mt-5 max-w-[11ch] font-display text-wall uppercase leading-[0.84] text-chalk">
        Proof is in the build.
      </h2>
    </div>
  );

  /* Reduced-motion fallback: static horizontal rails, no blending, no drag */
  if (reduced) {
    return (
      <section
        id="wall"
        aria-label="The wall — proof is in the build"
        className="on-dark relative overflow-hidden bg-ink px-pad py-section text-chalk"
      >
        <div aria-hidden className="gridlines pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative">
          <p className="eyebrow text-ash">(06) The wall — scroll to explore</p>
          <h2 className="mt-5 max-w-[11ch] font-display text-wall uppercase leading-[0.84] text-chalk">
            Proof is in the build.
          </h2>
          <div className="no-scrollbar -mx-pad mt-10 flex flex-col gap-4 overflow-x-auto px-pad">
            {ROWS.map((tiles, r) => (
              <div key={r} className="flex w-max gap-4">
                {tiles.map((tile, i) => (
                  <WallTile key={`${r}-${i}`} tile={tile} onNavigate={onNavigate} />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/work"
              className="border-b-[1.5px] border-lime pb-1 font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.1em] text-lime no-underline"
            >
              Open the full index →
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="wall"
      aria-label="The wall — proof is in the build. Drag or swipe to explore."
      onPointerDown={onPointerDown}
      onPointerMove={onBadgeMove}
      onPointerLeave={onBadgeLeave}
      className="on-dark relative isolate h-[100svh] min-h-[600px] touch-pan-y overflow-hidden bg-ink text-chalk select-none"
    >
      <div aria-hidden className="gridlines pointer-events-none absolute inset-0 opacity-60" />

      {/* Draggable field */}
      <div
        ref={rowsWrapRef}
        className="absolute inset-0 flex flex-col justify-center gap-[clamp(12px,1.6vw,22px)] will-change-transform"
      >
        {ROWS.map((tiles, r) => (
          <div
            key={r}
            ref={(node) => {
              rowRefs.current[r] = node;
            }}
            className="flex w-max items-stretch gap-[clamp(12px,1.6vw,22px)] will-change-transform"
          >
            {[0, 1, 2].map((copy) => (
              <div
                key={copy}
                data-wall-set
                aria-hidden={copy > 0 ? true : undefined}
                className="flex shrink-0 gap-[clamp(12px,1.6vw,22px)]"
              >
                {tiles.map((tile, i) => (
                  <WallTile
                    key={`${copy}-${r}-${i}`}
                    tile={tile}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {titleBlock}

      <Link
        href="/work"
        className="absolute bottom-7 right-pad z-30 inline-flex items-center gap-2 rounded-full border border-line-l bg-ink/80 px-4 py-2.5 font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.1em] text-chalk no-underline backdrop-blur-sm transition-colors duration-300 hover:border-lime hover:text-lime"
      >
        Open the full index <span aria-hidden>→</span>
      </Link>

      {/* Drag cursor label (pointer devices) */}
      <div
        ref={badgeRef}
        aria-hidden
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-16 w-16 place-items-center rounded-full bg-lime font-body text-[10px] font-extrabold uppercase leading-none tracking-[0.12em] text-ink shadow-frame transition-opacity duration-200 md:grid"
      >
        Drag
      </div>
    </section>
  );
}
