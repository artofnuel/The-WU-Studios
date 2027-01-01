import { Chip } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import type { Project } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const promises = [
  {
    number: "01",
    quote: "You'll always know where the work is.",
    chip: "Weekly drops",
    detail:
      "A working link, a short walkthrough and a shared plan with dates. No black box — you see progress while it's happening.",
  },
  {
    number: "02",
    quote: "The people you meet are the people who build.",
    chip: "No relay",
    detail:
      "No account-manager relay. You talk directly to the people doing the work.",
  },
  {
    number: "03",
    quote: "We stay after launch.",
    chip: "After launch",
    detail:
      "Hosting, edits, SEO and growth once the site is live — so launch is a beginning, not a handover cliff.",
  },
] as const;

/** The three studio promises. Also used by Belief on the homepage. */
export function PromiseCards() {
  return (
    <div className="mt-8 grid gap-px overflow-hidden rounded-frame border border-line bg-line md:grid-cols-3">
      {promises.map((item) => (
        <article key={item.number} className="flex flex-col justify-between bg-chalk p-[clamp(20px,2.6vw,34px)]">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-indigo">
                {item.number}
              </span>
              <Chip tone="lime" className="h-7 px-3 text-[10px]">
                {item.chip}
              </Chip>
            </div>
            <blockquote className="mt-7 font-display text-[clamp(24px,2.4vw,36px)] uppercase leading-[1.02] text-ink">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          </div>
          <div className="mt-7 border-t border-line pt-4">
            <p className="text-[13.5px] leading-[1.65] text-smoke">{item.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function StairGlyph() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 28"
      className="mx-[0.38em] h-[0.5em] w-[0.5em] shrink-0 self-center text-indigo"
    >
      <path d="M2 26V20H9V14H16V8H23V2H26V26Z" fill="currentColor" />
    </svg>
  );
}

/**
 * (05) In good company — bone (foundation §6.2 #9).
 * Velocity marquee of client names + a wall of studio promises. Client quotes
 * are shown only with written permission, so none are invented here.
 */
export function Company({ projects }: { projects: Project[] }) {
  const names = projects.map((project) => project.title);
  const half = [...names, ...names];

  return (
    <section id="company" className="border-t border-line bg-bone px-pad py-section text-ink">
      <SectionHead
        tone="on-light"
        index="05"
        label="In good company"
        meta={<span>Small brands, big opinions</span>}
      />

      {/* Client name marquee */}
      <div
        className="marquee-mask relative mt-8 overflow-hidden border-y border-line py-4"
        aria-label={`Clients: ${names.join(", ")}`}
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center whitespace-nowrap"
            >
              {half.map((name, i) => (
                <span key={`${copy}-${name}-${i}`} className="inline-flex items-center">
                  <span
                    className={cn(
                      "font-display text-[clamp(40px,7vw,116px)] uppercase leading-[0.9]",
                      i % 2 === 0
                        ? "text-ink"
                        : "text-transparent [-webkit-text-stroke:1.5px_var(--ink)]",
                    )}
                  >
                    {name}
                  </span>
                  <StairGlyph />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Promise band — three studio promises (no invented client quotes) */}
      <div className="mt-12 grid gap-x-[clamp(28px,5vw,80px)] gap-y-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <h2 className="font-display text-[clamp(34px,4.4vw,72px)] uppercase leading-[0.9] text-ink">
          Built with,{" "}
          <em className="font-cond font-extrabold lowercase italic text-indigo">not just for.</em>
        </h2>
        <p className="max-w-[50ch] text-lead text-smoke lg:justify-self-end lg:pb-1">
          Small brands, big opinions — here&rsquo;s what it&rsquo;s like to build with us. We
          publish client words once we have them in writing, so this space carries our promises
          until then.
        </p>
      </div>

      <PromiseCards />
    </section>
  );
}
