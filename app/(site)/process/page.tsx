import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

export const metadata: Metadata = {
  title: "How a build runs",
  description:
    "No mystery. Here's exactly how a build runs at The WU Studios, week by week — review, blueprint, build, launch and grow.",
  alternates: { canonical: "/process" },
};

const steps = [
  {
    number: "01",
    name: "Review",
    timing: "Week 1",
    copy: "A call and a look under the hood: goals, audience, analytics, what's broken, what's worth keeping.",
    youGet: ["Audit notes and a recommendation", "An honest yes / no on a rebuild", "A short list of quick wins"],
    weNeed: ["Access to your site and analytics", "45 minutes with a decision-maker"],
  },
  {
    number: "02",
    name: "Blueprint",
    timing: "Weeks 1–2",
    copy: "Scope, sitemap, wireframes and a fixed quote. You know exactly what you're getting and when.",
    youGet: ["Sitemap and page scope", "Wireframes for key pages", "Fixed quote and dated plan"],
    weNeed: ["Your content list", "Decisions on scope and integrations"],
  },
  {
    number: "03",
    name: "Build",
    timing: "Weeks 2–6",
    copy: "Design and development in weekly drops. You review in the browser, not a PDF.",
    youGet: ["A staging link updated weekly", "Short walkthrough video each drop", "One thread for feedback"],
    weNeed: ["Feedback within two business days", "Copy, images and product data as agreed"],
  },
  {
    number: "04",
    name: "Launch",
    timing: "Launch week",
    copy: "QA across devices, SEO basics, analytics, redirects, and a handover you can actually use.",
    youGet: ["Device and browser QA", "Analytics, Search Console and redirects", "Training and credentials handover"],
    weNeed: ["Final sign-off", "DNS / domain access"],
  },
  {
    number: "05",
    name: "Grow",
    timing: "Ongoing",
    copy: "Optional retainer: content, CRO, SEO and support. We keep the site earning after launch.",
    youGet: ["Monthly health and analytics report", "A rolling growth roadmap", "Priority support window"],
    weNeed: ["A 30-minute monthly review"],
  },
] as const;

export default function ProcessPage() {
  return (
    <>
      <PageHero
        label="Process"
        meta={
          <>
            <span>5 steps</span>
            <span className="hidden sm:inline">Weekly drops · one thread</span>
          </>
        }
        title={
          <>
            How a build{" "}
            <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
              runs.
            </em>
          </>
        }
        lead="No mystery, no black box. Here's exactly how a build runs, week by week — what you get at each stage and what we need from you."
      />

      <section className="bg-bone px-pad py-section text-ink">
        <ol className="border-t border-line">
          {steps.map((step) => (
            <li key={step.number} className="border-b border-line py-[clamp(28px,3.4vw,48px)]">
              <div className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-5 lg:grid-cols-[0.85fr_1.15fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-[clamp(44px,5.4vw,88px)] leading-[0.8] text-indigo">
                      {step.number}
                    </span>
                    <Chip tone="lime" className="h-7 px-3 text-[10px]">
                      {step.timing}
                    </Chip>
                  </div>
                  <h2 className="mt-4 font-display text-[clamp(32px,4vw,60px)] uppercase leading-[0.92] text-ink">
                    {step.name}
                  </h2>
                  <p className="mt-3 max-w-[38ch] text-[15px] leading-[1.6] text-smoke">{step.copy}</p>
                </div>

                <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-smoke">What you get</p>
                    <ul className="mt-2.5 space-y-1.5">
                      {step.youGet.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[14px] leading-[1.5] text-ink/85">
                          <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-indigo" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow text-smoke">What we need from you</p>
                    <ul className="mt-2.5 space-y-1.5">
                      {step.weNeed.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[14px] leading-[1.5] text-ink/85">
                          <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-lime" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* Cadence + honesty */}
        <div className="mt-[clamp(48px,6vw,96px)] grid gap-x-[clamp(28px,5vw,80px)] gap-y-8 lg:grid-cols-2">
          <div className="rounded-frame border border-line bg-chalk p-[clamp(20px,3vw,36px)]">
            <p className="eyebrow text-smoke">
              <span className="mr-2 text-indigo">(06)</span> Communication
            </p>
            <h2 className="mt-3 font-display text-[clamp(28px,3.4vw,48px)] uppercase leading-[0.95] text-ink">
              One thread.
              <br />
              <em className="font-cond font-extrabold lowercase italic text-indigo">No chasing.</em>
            </h2>
            <ul className="mt-5 space-y-3 border-t border-line pt-4">
              {[
                "A weekly drop with a working link and a short walkthrough.",
                "One Slack or WhatsApp thread — no scattered email chains.",
                "One call a week, at a time that suits you.",
                "A shared plan with dates, owners and the next decision.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[14px] leading-[1.55] text-ink/85">
                  <span aria-hidden className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-frame bg-ink p-[clamp(20px,3vw,36px)] text-chalk">
            <p className="eyebrow text-ash">
              <span className="mr-2 text-lime">(07)</span> What could go wrong
            </p>
            <h2 className="mt-3 font-display text-[clamp(28px,3.4vw,48px)] uppercase leading-[0.95] text-chalk">
              We plan for{" "}
              <em className="font-cond font-extrabold lowercase italic text-lime">real life.</em>
            </h2>
            <dl className="mt-5 space-y-4 border-t border-line-l pt-4">
              {[
                ["Scope changes", "Quoted in writing as a change order before anyone builds it."],
                ["Late content", "The launch date moves with the content — we tell you early, not at the end."],
                ["Feedback rounds", "Two rounds per stage included. Extra rounds are hourly, agreed up front."],
                ["Rebuild vs fix", "If a fix is cheaper than a rebuild, we'll say so — even when it earns us less."],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt className="font-body text-[14px] font-bold text-chalk">{term}</dt>
                  <dd className="mt-1 text-[13px] leading-[1.55] text-chalk/70">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="font-display text-[clamp(28px,3.6vw,52px)] uppercase leading-[0.92] text-ink">
            Ready when you are.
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
