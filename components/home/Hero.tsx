import { Clock } from "@/components/layout/Clock";
import { Button, LinkArrow } from "@/components/ui/Button";
import { Frame } from "@/components/ui/Frame";
import { PreviewMock, type PreviewSlug } from "@/components/ui/ProjectPreview";
import { HeroIntro } from "@/components/home/HeroIntro";
import { site } from "@/lib/site";
import type { Project } from "@/lib/content/types";

const KNOWN_SLUGS: PreviewSlug[] = [
  "lovenvows",
  "lamide-johnson",
  "nf-aware-nigeria",
  "aquatec",
  "n-tier",
  "raum",
];

function previewFor(slug: string): PreviewSlug {
  return (KNOWN_SLUGS as string[]).includes(slug) ? (slug as PreviewSlug) : "lovenvows";
}

/**
 * Home hero — ink, 100svh (foundation §6.2 #1).
 * Locked lockup: WITH US / IS WITH YOU. / every step of the way.
 */
export function Hero({
  project,
  timeZone = "Africa/Lagos",
}: {
  /** Flagship work shown in the browser frame (first featured project) */
  project?: Project | null;
  timeZone?: string;
}) {
  const liveUrl = project?.liveUrl || "https://lovenvows.com";
  const frameUrl = liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const hasCover = Boolean(project?.cover?.url);
  const creditLabel = project ? `${project.title} · ${project.type}` : "Lovenvows · Wedding platform";

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-chalk">
      {/* backdrop: blueprint grid fading into ink + soft indigo glow behind the frame */}
      <div
        aria-hidden
        className="gridlines pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,transparent_82%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[8%] -z-10 h-[62vw] w-[62vw] rounded-full bg-[radial-gradient(circle,rgba(59,59,245,0.28)_0%,rgba(59,59,245,0.06)_42%,transparent_68%)] blur-[2px]"
      />

      <HeroIntro className="flex flex-1 flex-col justify-center px-pad pb-[clamp(28px,4vw,56px)] pt-[calc(var(--nav-h)+clamp(28px,5vw,72px))]">
        <div className="grid items-center gap-x-[clamp(28px,4.4vw,80px)] gap-y-12 lock:grid-cols-[1.12fr_0.88fr]">
          {/* Copy */}
          <div>
            <h1 className="font-display text-hero uppercase text-chalk">
              <span className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="block">
                  With Us
                </span>
              </span>
              <span className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="block">
                  is With You.
                </span>
              </span>
              <span className="mt-[0.12em] block overflow-hidden pb-[0.1em]">
                <em
                  data-hero-line
                  className="block font-cond text-promise font-extrabold lowercase italic tracking-normal text-lime sm:whitespace-nowrap"
                >
                  every step of the way.
                </em>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-[clamp(18px,2.2vw,30px)] max-w-[520px] text-lead text-chalk/90"
            >
              Websites, stores and digital foundations for startups, ecommerce sellers and small
              brands —{" "}
              <strong className="font-semibold text-chalk">
                from first idea to long after launch.
              </strong>
            </p>

            <div data-hero-fade className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
              <Button href={site.navCta.href} variant="solid">
                {site.navCta.label}
              </Button>
              <Button href="/work" variant="outline">
                See the work
              </Button>
              <LinkArrow href="/teardown" className="text-chalk">
                Get a free teardown
              </LinkArrow>
            </div>

            <p data-hero-fade className="eyebrow mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-ash">
              <span className="inline-flex items-center gap-2 text-lime">
                <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-lime" />
                Ideate
              </span>
              <span aria-hidden className="text-smoke">
                ·
              </span>
              <span>Build &amp; manage</span>
              <span aria-hidden className="text-smoke">
                ·
              </span>
              <span>Market</span>
              <span className="text-smoke">— three ways we work with you.</span>
            </p>
          </div>

          {/* Live build in a browser frame */}
          <div data-hero-frame className="relative">
            <Frame
              url={frameUrl}
              image={project?.cover ?? null}
              priority
              label={
                hasCover
                  ? undefined
                  : `Preview of ${creditLabel}: ${project?.tagline ?? "The Digital Home for Modern African Weddings."}`
              }
              imageClassName="object-top"
            >
              <PreviewMock slug={previewFor(project?.slug ?? "lovenvows")} />
            </Frame>

            {/* credit strip under the frame */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-line-l pt-3.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.1em] text-lime">
                <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-lime" />
                Now live
              </span>
              <span className="eyebrow min-w-0 flex-1 truncate text-chalk">{creditLabel}</span>
              <span aria-hidden className="relative hidden h-0.5 min-w-[90px] flex-1 bg-line-l sm:block">
                <span className="absolute inset-y-0 left-0 w-[38%] bg-lime" />
              </span>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-medium uppercase leading-none tracking-[0.1em] text-ash no-underline transition-colors duration-300 hover:text-lime"
              >
                Visit live site <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </HeroIntro>

      {/* bottom ticker bar */}
      <div className="relative z-10 flex items-stretch border-t border-line-l bg-ink/60 backdrop-blur-[2px]">
        <div className="ticker-mask min-w-0 flex-1 overflow-hidden py-4">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex shrink-0 items-center"
              >
                {site.ticker.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="eyebrow flex shrink-0 items-center gap-7 pr-7 text-ash"
                  >
                    {item}
                    <span aria-hidden className="text-lime">
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="hidden shrink-0 items-center gap-2 border-l border-line-l px-5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ash sm:flex">
          Studio <Clock timeZone={timeZone} />
        </div>
      </div>
    </section>
  );
}
