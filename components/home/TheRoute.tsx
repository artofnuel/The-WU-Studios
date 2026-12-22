"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { SectionHead } from "@/components/ui/Eyebrow";
import { servicePackages } from "@/lib/services";
import { cn } from "@/lib/utils";

const NODE_POS: [number, number][] = [
  [70, 48],
  [222, 106],
  [84, 166],
  [222, 226],
  [86, 286],
  [220, 346],
  [88, 408],
];

const ROUTE_PATH =
  "M70 48 C 176 48 242 68 222 106 C 202 144 62 138 84 166 C 106 194 242 186 222 226 C 202 266 64 258 86 286 C 108 314 240 308 220 346 C 200 384 66 376 88 408";

/** Soft bracket arc around a group of station rows (right of the map). */
function bracketPath(yTop: number, yBottom: number) {
  const mid = (yTop + yBottom) / 2;
  return `M256 ${yTop} C 290 ${yTop + (mid - yTop) * 0.55}, 290 ${mid + (yBottom - mid) * 0.45}, 256 ${yBottom}`;
}

const COUNT_WORDS = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * (04) The route — ink (foundation §6.2 #7).
 * Sticky SVG route map with the station nodes on the left, accordion on the right.
 * Auto-advances every 3.6s until the visitor picks a station.
 */
export function TheRoute() {
  const stations = useMemo(
    () =>
      servicePackages.flatMap((pkg) =>
        pkg.services.map((service, i) => ({
          id: `${pkg.slug}-${i}`,
          station: service.station,
          name: service.name,
          description: service.description,
          goodFor: service.goodFor,
          deliverables: service.deliverables.slice(0, 3),
          packageName: pkg.name,
          packageSlug: pkg.slug,
        })),
      ),
    [],
  );

  /** y-brackets grouping each package's stations on the route map. */
  const brackets = useMemo(
    () =>
      servicePackages.map((pkg, pkgIndex) => {
        const ys = pkg.services
          .map((_, i) => {
            const stationIndex = servicePackages
              .slice(0, pkgIndex)
              .reduce((total, previous) => total + previous.services.length, 0) + i;
            return NODE_POS[stationIndex]?.[1] ?? 0;
          })
          .filter(Boolean);
        const yTop = Math.min(...ys) - 26;
        const yBottom = Math.max(...ys) + 26;
        return {
          slug: pkg.slug,
          number: pkg.number,
          d: bracketPath(yTop, yBottom),
          labelY: (yTop + yBottom) / 2 + 2.5,
        };
      }),
    [],
  );

  const countWord = COUNT_WORDS[stations.length] ?? String(stations.length);

  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setActive((index) => (index + 1) % stations.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [autoPlay, stations.length]);

  const select = (index: number) => {
    setAutoPlay(false);
    setActive(index);
  };

  return (
    <section id="route" className="on-dark relative overflow-hidden bg-ink px-pad py-section text-chalk">
      <div
        aria-hidden
        className="gridlines pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <div className="relative">
        <SectionHead
          tone="on-dark"
          index="04"
          label="The route"
          meta={
            <>
              <span>{servicePackages.length} packages</span>
              <span className="hidden sm:inline">{stations.length} stations</span>
            </>
          }
        />

        <div className="mt-8 grid gap-x-[clamp(28px,5vw,80px)] gap-y-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h2 className="font-display text-[clamp(38px,5.8vw,100px)] uppercase leading-[0.88] text-chalk">
            Three packages. {countWord} stations.{" "}
            <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
              One journey.
            </em>
          </h2>
          <p className="max-w-[46ch] text-lead text-chalk/80 lg:justify-self-end lg:pb-2">
            Start anywhere — most clients begin with Ideation, build with Web &amp; Management,
            then stay for Digital Marketing &amp; Growth.
          </p>
        </div>

        <div className="mt-12 grid gap-x-[clamp(28px,5vw,72px)] gap-y-10 lg:grid-cols-[minmax(280px,0.8fr)_1.2fr] lg:items-start">
          {/* Left — sticky route map */}
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+28px)]">
            <div className="relative rounded-frame border border-line-l bg-ink-2 p-[clamp(14px,2vw,24px)]">
              <div aria-hidden className="gridlines pointer-events-none absolute inset-0 rounded-frame opacity-80" />

              <div className="relative mx-auto max-w-[340px]">
                <svg
                  viewBox="0 0 300 460"
                  role="img"
                  aria-label={`Route map: ${stations.length} numbered stations across three packages — Ideation & Consultation, Web Building & Management and Digital Marketing & Growth.`}
                  className="h-auto w-full overflow-visible"
                >
                  {/* Package brackets */}
                  <g
                    fill="none"
                    stroke="var(--lime)"
                    strokeOpacity="0.5"
                    strokeWidth="1.1"
                    strokeDasharray="3 5"
                    strokeLinecap="round"
                  >
                    {brackets.map((bracket) => (
                      <path key={bracket.slug} d={bracket.d} />
                    ))}
                  </g>

                  {/* Package numbers beside brackets */}
                  {brackets.map((bracket) => (
                    <text
                      key={bracket.number}
                      x="286"
                      y={bracket.labelY}
                      textAnchor="end"
                      className="font-mono"
                      fontSize="7.5"
                      letterSpacing="1"
                      fill="var(--lime)"
                      opacity="0.75"
                    >
                      PKG {bracket.number}
                    </text>
                  ))}

                  {/* The route */}
                  <path
                    d={ROUTE_PATH}
                    fill="none"
                    stroke="var(--chalk)"
                    strokeOpacity="0.24"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />

                  {/* Station nodes */}
                  {stations.map((station, i) => {
                    const [x, y] = NODE_POS[i] ?? [150, 40 + i * 60];
                    const isActive = i === active;
                    const labelOnLeft = x > 150;
                    const delay = `${(i * -0.9).toFixed(1)}s`;
                    return (
                      <g key={station.id} transform={`translate(${x} ${y})`}>
                        <g className="route-float" style={{ animationDelay: delay }}>
                          {/* Active glow */}
                          <circle
                            r="30"
                            fill="var(--lime)"
                            opacity={isActive ? 0.16 : 0}
                            className="transition-opacity duration-500"
                          />
                          <circle
                            r="22"
                            fill="none"
                            stroke="var(--lime)"
                            strokeOpacity={isActive ? 0.55 : 0}
                            strokeWidth="1"
                            className="transition-opacity duration-500"
                          />
                          <circle
                            r="14"
                            fill={isActive ? "var(--lime)" : "var(--ink)"}
                            stroke={isActive ? "var(--lime)" : "rgba(250,249,244,0.4)"}
                            strokeWidth="1.4"
                            className="transition-colors duration-400"
                          />
                          <text
                            textAnchor="middle"
                            y="3.4"
                            className="font-mono"
                            fontSize="9.5"
                            fontWeight="600"
                            fill={isActive ? "#0F1013" : "#FAF9F4"}
                          >
                            {pad(i + 1)}
                          </text>
                          <text
                            x={labelOnLeft ? -22 : 22}
                            y="3.2"
                            textAnchor={labelOnLeft ? "end" : "start"}
                            className="font-mono"
                            fontSize="7.6"
                            fontWeight="500"
                            letterSpacing="1.2"
                            fill={isActive ? "#C8F24E" : "#A5A59D"}
                          >
                            {station.station.toUpperCase()}
                          </text>
                        </g>

                        {/* Hit target / keyboard control */}
                        <circle
                          r="30"
                          fill="transparent"
                          tabIndex={0}
                          role="button"
                          aria-label={`Station ${pad(i + 1)}: ${station.station} — ${station.name}`}
                          aria-pressed={isActive}
                          className="cursor-pointer outline-none focus-visible:stroke-lime focus-visible:stroke-2"
                          onClick={() => select(i)}
                          onMouseEnter={() => select(i)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              select(i);
                            }
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              <p className="relative mt-2 text-center font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ash">
                Blueprint route · {servicePackages.length} packages / {stations.length} stations
              </p>
            </div>

            {/* Package chips → services anchors */}
            <div className="mt-4 flex flex-wrap gap-2">
              {servicePackages.map((pkg) => (
                <Link
                  key={pkg.slug}
                  href={`/services#${pkg.slug}`}
                  className="inline-flex h-8 items-center gap-2 rounded-full border border-line-l px-3 font-body text-[10px] font-extrabold uppercase leading-none tracking-[0.08em] text-chalk no-underline transition-colors duration-300 hover:border-lime hover:text-lime"
                >
                  <span className="font-mono font-medium text-lime">{pkg.number}</span>
                  {pkg.name.replace(" & ", " & ")}
                </Link>
              ))}
            </div>
          </div>

          {/* Right — accordion */}
          <div className="border-t border-line-l">
            {stations.map((station, i) => {
              const isActive = i === active;
              return (
                <div key={station.id} className="border-b border-line-l">
                  <h3>
                    <button
                      type="button"
                      id={`route-trigger-${i}`}
                      aria-expanded={isActive}
                      aria-controls={`route-panel-${i}`}
                      onClick={() => select(i)}
                      className="grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-start gap-x-4 py-5 text-left sm:gap-x-6 sm:py-6"
                    >
                      <span
                        className={cn(
                          "pt-1.5 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors duration-300",
                          isActive ? "text-lime" : "text-ash",
                        )}
                      >
                        {pad(i + 1)}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block font-display text-[clamp(24px,2.9vw,46px)] uppercase leading-[0.92] transition-colors duration-300",
                            isActive ? "text-lime" : "text-chalk",
                          )}
                        >
                          {station.name}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em]">
                          <span className="text-lime">{station.station}</span>
                          <span aria-hidden className="text-smoke">
                            ·
                          </span>
                          <span className="text-ash">{station.packageName}</span>
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "mt-1 font-display text-[26px] leading-none transition-transform duration-400 ease-brand-out",
                          isActive ? "rotate-45 text-lime" : "text-ash",
                        )}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`route-panel-${i}`}
                    role="region"
                    aria-labelledby={`route-trigger-${i}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-brand-out",
                      isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-7 pl-[calc(11px+1rem)] pr-1 sm:pl-[calc(11px+1.5rem)]">
                        <p className="max-w-[56ch] text-[15px] leading-[1.65] text-chalk/80">
                          {station.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-l pt-4">
                          {station.deliverables.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ash"
                            >
                              <span aria-hidden className="h-1 w-1 rounded-full bg-lime" />
                              {item}
                            </span>
                          ))}
                        </div>

                        <p className="mt-4 text-[13px] leading-[1.6] text-chalk/65">
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-lime">
                            Good for:{" "}
                          </span>
                          {station.goodFor}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                          <Link
                            href={`/start?package=${station.packageSlug}`}
                            className="inline-flex h-10 items-center gap-2 rounded-full bg-chalk px-5 font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.1em] text-ink no-underline transition-colors duration-300 hover:bg-lime"
                          >
                            Request a quote <span aria-hidden>→</span>
                          </Link>
                          <Link
                            href={`/services#${station.packageSlug}`}
                            className="border-b-[1.5px] border-chalk/50 pb-1 font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.1em] text-chalk no-underline transition-colors hover:border-lime hover:text-lime"
                          >
                            What&rsquo;s included
                          </Link>
                          <Link
                            href="/work"
                            className="border-b-[1.5px] border-chalk/50 pb-1 font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.1em] text-chalk no-underline transition-colors hover:border-lime hover:text-lime"
                          >
                            See builds
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
