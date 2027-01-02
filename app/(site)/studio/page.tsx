import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { LiveDot } from "@/components/ui/Chip";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "The WU Studios (With Us Studios) is a small, senior studio for startups, ecommerce sellers and small brands. WU is short for With Us — With Us is With You, every step of the way.",
  alternates: { canonical: "/studio" },
};

const principles = [
  {
    number: "01",
    title: "We explain, we don't lecture.",
    copy: "No jargon walls. You'll know what we're doing, why it matters and what it costs — in language you can repeat to your team.",
  },
  {
    number: "02",
    title: "We ship in weeks, not quarters.",
    copy: "Small scope, tight loops, working links. A launch you can react to beats a perfect deck that never ships.",
  },
  {
    number: "03",
    title: "We measure what we ship.",
    copy: "Analytics and Search Console from day one. If a change didn't move anything, we say so and try the next thing.",
  },
] as const;

const tools = ["Next.js", "Shopify", "WooCommerce", "Figma", "GA4", "Search Console", "Vercel", "Sanity"] as const;

export default function StudioPage() {
  return (
    <>
      <PageHero
        label="Studio"
        meta={
          <>
            <LiveDot>Open for builds</LiveDot>
            <span className="hidden sm:inline">Small team · senior only</span>
          </>
        }
        title={
          <>
            With Us is{" "}
            <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
              With You.
            </em>
          </>
        }
        lead="The WU Studios is a small studio for startups, ecommerce sellers and small brands. We ideate, build, manage and market the digital side — and we stay for the part after launch."
      />

      {/* The belief */}
      <section className="bg-bone px-pad py-section text-ink">
        <div className="grid gap-x-[clamp(28px,5vw,80px)] gap-y-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-smoke">
              <span className="mr-2 text-indigo">(01)</span> The belief
            </p>
            <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,68px)] uppercase leading-[0.9] text-ink">
              A foundation
              <br />
              problem.
              <br />
              <em className="font-cond font-extrabold lowercase italic text-indigo">Not a marketing one.</em>
            </h2>
          </div>

          <div className="max-w-[62ch] space-y-5 text-lead text-ink/85">
            <p className="text-[clamp(20px,2.2vw,30px)] font-semibold leading-[1.3] text-ink">
              Most small brands don&rsquo;t have a marketing problem. They have a foundation problem.
            </p>
            <p>
              A site that loads slowly. A checkout that asks too much. A brand that looks like
              everyone else&rsquo;s. No amount of ads fixes that.
            </p>
            <p>
              So we start with the foundation — clear positioning, a fast site, a store that sells,
              content that keeps moving — and we stay through the messy middle, the launch, and the
              months after.
            </p>

            <div className="rounded-frame border border-line bg-chalk p-[clamp(18px,2.6vw,32px)]">
              <p className="eyebrow text-smoke">
                <span className="mr-2 text-indigo">(02)</span> Why &ldquo;WU&rdquo;
              </p>
              <p className="mt-3 text-[clamp(17px,1.8vw,21px)] font-semibold leading-[1.35] text-ink">
                WU is short for With Us.
              </p>
              <p className="mt-2 text-[15px] leading-[1.65] text-smoke">
                It comes from Emmanuel — <em>God with us.</em> Not a slogan on a wall: a way of
                working. He didn&rsquo;t leave us to figure it out alone, and we won&rsquo;t leave you
                alone in yours.
              </p>
            </div>

            <p className="font-display text-[clamp(24px,3vw,40px)] uppercase leading-[1.05] text-ink">
              With Us is With You.{" "}
              <em className="font-cond font-extrabold lowercase italic text-indigo">
                Every step of the way.
              </em>
            </p>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-[clamp(56px,7vw,112px)]">
          <p className="eyebrow text-smoke">
            <span className="mr-2 text-indigo">(03)</span> Three principles
          </p>
          <div className="mt-5 grid gap-px overflow-hidden rounded-frame border border-line bg-line md:grid-cols-3">
            {principles.map((p) => (
              <article key={p.number} className="bg-chalk p-[clamp(20px,2.6vw,32px)]">
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-indigo">
                  {p.number}
                </span>
                <h3 className="mt-4 font-display text-[clamp(24px,2.6vw,34px)] uppercase leading-[0.95] text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.6] text-smoke">{p.copy}</p>
              </article>
            ))}
          </div>
        </div>

        {/* How we work + tools */}
        <div className="mt-[clamp(48px,6vw,96px)] grid gap-x-[clamp(28px,5vw,80px)] gap-y-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-smoke">
              <span className="mr-2 text-indigo">(04)</span> How we work
            </p>
            <h2 className="mt-4 font-display text-[clamp(30px,3.8vw,56px)] uppercase leading-[0.92] text-ink">
              Senior hands,
              <br />
              <em className="font-cond font-extrabold lowercase italic text-indigo">no handoffs.</em>
            </h2>
            <ul className="mt-5 space-y-3 border-t border-line pt-4">
              {[
                "Small team. The people you meet are the people who build.",
                "Weekly drops and one thread — you always know where the work is.",
                "We stay after launch: management, content, SEO and support.",
                "Honest scope. If a fix is cheaper than a rebuild, we'll say so.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-[1.55] text-ink/85">
                  <span aria-hidden className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-frame bg-ink p-[clamp(20px,3vw,36px)] text-chalk">
            <p className="eyebrow text-ash">The stack, quietly</p>
            <p className="mt-3 text-[14px] leading-[1.6] text-chalk/75">
              Tools are not the pitch — but they should be fast, boring and yours to keep.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-line-l px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-chalk/80"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line-l pt-4 text-[13px] leading-[1.6] text-ash">
              Currently: open for builds and free teardowns.
            </p>
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="max-w-[40ch] text-[15px] leading-[1.6] text-smoke">
            If that sounds like the kind of studio you want in your corner, start with a free
            teardown.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button href="/teardown" variant="ink">
              Get a free teardown <span aria-hidden>→</span>
            </Button>
            <Button href="/start" variant="outline" className="text-ink">
              Request a quote
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
