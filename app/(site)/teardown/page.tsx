import type { Metadata } from "next";

import { TeardownForm } from "@/components/teardown/TeardownForm";
import { Button } from "@/components/ui/Button";
import { Chip, LiveDot } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Free 20-minute website teardown",
  description:
    "A free 20-minute teardown of your site: up to five fixes on one page, ranked by impact — speed, clarity, conversion and search. No obligation, from The WU Studios.",
  alternates: { canonical: "/teardown" },
};

const checks = [
  {
    number: "01",
    title: "Five fixes, ranked",
    copy: "The five changes we'd make first, in the order we'd make them — so you know what to do on Monday morning.",
  },
  {
    number: "02",
    title: "One page, not a deck",
    copy: "No forty-slide audit. A single sheet you can action yourself, hand to your developer, or use to brief us.",
  },
  {
    number: "03",
    title: "Speed & mobile check",
    copy: "How your site actually feels on a real phone — and which images, scripts or decisions are slowing it down.",
  },
  {
    number: "04",
    title: "The first screen",
    copy: "Whether a first-time visitor can tell what you do, who it's for and what to do next before they scroll.",
  },
  {
    number: "05",
    title: "A 20-minute call",
    copy: "Optional. We'll walk through the teardown together and answer questions. No pitch, no obligation after.",
  },
] as const;

const fits = [
  {
    label: "You're live, but flat",
    copy: "Traffic arrives and leaves. You've a hunch the site is the problem but aren't sure where to start.",
  },
  {
    label: "Your store leaks at checkout",
    copy: "Products get viewed, carts get filled, sales don't follow. We'll look at the path from product to paid.",
  },
  {
    label: "You're about to launch",
    copy: "The new site is nearly ready and you want a second pair of eyes before you send it to customers.",
  },
] as const;

const sampleFindings = [
  { label: "Speed on mobile", value: "Slow", note: "Hero image is 2.4 MB and blocking first paint.", tone: "alert" as const },
  { label: "First-screen clarity", value: "Unclear", note: "The headline describes the product, not the outcome.", tone: "alert" as const },
  { label: "Checkout steps", value: "5 → 3", note: "Guest checkout and address autocomplete remove two steps.", tone: "fix" as const },
  { label: "Page titles", value: "Rewrite", note: "Three core pages share the same generic title tag.", tone: "fix" as const },
];

export default function TeardownPage() {
  return (
    <>
      {/* Hero + form */}
      <section className="on-dark relative overflow-hidden bg-ink px-pad pb-section pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))] text-chalk">
        <div
          aria-hidden
          className="gridlines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-[10%] top-[6%] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(59,59,245,0.26)_0%,transparent_66%)]"
        />

        <div className="relative">
          <SectionHead
            label="Free teardown"
            meta={
              <>
                <LiveDot>Open for builds</LiveDot>
                <span className="hidden sm:inline">20 minutes · No obligation</span>
              </>
            }
          />

          <div className="mt-8 grid gap-x-[clamp(32px,5vw,88px)] gap-y-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="indigo">Free</Chip>
                <Chip tone="outline-light">20 minutes</Chip>
                <Chip tone="outline-light">One page</Chip>
              </div>
              <h1 className="mt-6 font-display text-[clamp(48px,7.2vw,124px)] uppercase leading-[0.84] tracking-[-0.005em] text-chalk">
                A free 20-minute{" "}
                <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
                  teardown
                </em>{" "}
                of your site.
              </h1>
              <p className="mt-7 max-w-[46ch] text-lead text-chalk/85">
                Send us your URL and we&rsquo;ll show you where your site is losing customers —
                five fixes, one page, ranked by impact. No obligation, no sales sequence.
              </p>

              <ul className="mt-9 grid gap-3 border-t border-line-l pt-6 sm:grid-cols-3">
                {[
                  ["5", "fixes, ranked by impact"],
                  ["1", "page you can act on"],
                  ["0", "obligation after the call"],
                ].map(([number, label]) => (
                  <li key={label}>
                    <span className="block font-display text-[clamp(34px,3.4vw,48px)] leading-none text-lime">
                      {number}
                    </span>
                    <span className="mt-2 block text-[13px] leading-[1.45] text-ash">{label}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-[14px] leading-[1.65] text-ash">
                Prefer to send a proper brief instead?{" "}
                <a
                  href="/start"
                  className="text-chalk underline decoration-line-l underline-offset-4 transition-colors hover:text-lime"
                >
                  Request a quote →
                </a>
              </p>
            </div>

            <div id="request" className="scroll-mt-[calc(var(--nav-h)+24px)] lg:sticky lg:top-[calc(var(--nav-h)+28px)] lg:self-start">
              <TeardownForm />
              <p className="mt-4 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.1em] text-smoke">
                We use your details only to send the teardown and reply to your request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="bg-bone px-pad py-section text-ink">
        <SectionHead
          tone="on-light"
          index="01"
          label="What you get"
          meta={<span>In writing · Within one working day</span>}
        />
        <div className="mt-8 grid gap-x-[clamp(28px,5vw,80px)] gap-y-6 lg:grid-cols-[0.9fr_1.1fr]">
          <h2 className="font-display text-[clamp(38px,5.4vw,92px)] uppercase leading-[0.88] text-ink">
            A straight answer,{" "}
            <em className="font-cond font-extrabold lowercase italic text-indigo">on one page.</em>
          </h2>
          <p className="max-w-[48ch] text-lead text-smoke lg:justify-self-end lg:pb-2">
            We look at your site the way a first-time customer would — on a phone, with three
            seconds of patience — then check the plumbing underneath. You get the same notes we
            would use ourselves.
          </p>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-frame border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
          {checks.map((check) => (
            <li key={check.number} className="flex flex-col bg-chalk p-[clamp(18px,2vw,28px)]">
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-indigo">
                {check.number}
              </span>
              <h3 className="mt-5 font-display text-[clamp(22px,2.2vw,30px)] uppercase leading-[0.95] text-ink">
                {check.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.6] text-smoke">{check.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Who it's for + sample preview */}
      <section className="border-t border-line bg-chalk px-pad py-section text-ink">
        <div className="grid gap-x-[clamp(28px,5vw,80px)] gap-y-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead tone="on-light" index="02" label="Who it's for" />
            <h2 className="mt-6 font-display text-[clamp(36px,4.6vw,76px)] uppercase leading-[0.9] text-ink">
              If any of these{" "}
              <em className="font-cond font-extrabold lowercase italic text-indigo">sound familiar.</em>
            </h2>
            <ul className="mt-8 border-t border-line">
              {fits.map((item, i) => (
                <li key={item.label} className="flex gap-5 border-b border-line py-5">
                  <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-indigo">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-body text-[16px] font-bold leading-snug text-ink">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-smoke">{item.copy}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="#request" variant="ink">
                Get my free teardown <span aria-hidden>↑</span>
              </Button>
            </div>
          </div>

          {/* Sample teardown preview — illustrative, not a real client */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="eyebrow text-smoke">
                <span className="mr-2 text-indigo">(03)</span> Sample teardown preview
              </p>
              <Chip>Illustrative example</Chip>
            </div>

            <div className="mt-5 overflow-hidden rounded-frame border border-line bg-bone shadow-frame-light">
              {/* sheet header */}
              <div className="flex items-center justify-between gap-4 border-b border-line bg-chalk px-6 py-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="inline-flex items-center rounded-md bg-ink px-[7px] pb-[3px] pt-[5px] font-display text-[17px] leading-[0.8] text-lime"
                  >
                    WU
                  </span>
                  <div>
                    <p className="font-display text-[15px] uppercase leading-none text-ink">
                      Site teardown
                    </p>
                    <p className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-smoke">
                      Sample store · yourbrand.com
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-smoke">
                  Page 1 / 1
                </span>
              </div>

              {/* headline finding */}
              <div className="border-b border-line px-6 py-6">
                <p className="eyebrow text-smoke">The short version</p>
                <p className="mt-2 font-display text-[clamp(24px,2.6vw,36px)] uppercase leading-[0.94] text-ink">
                  The product looks good. The first three seconds{" "}
                  <em className="font-cond font-extrabold lowercase italic text-indigo">
                    don&rsquo;t.
                  </em>
                </p>
              </div>

              {/* findings */}
              <ul className="divide-y divide-line px-6">
                {sampleFindings.map((finding) => (
                  <li key={finding.label} className="grid gap-2 py-4 sm:grid-cols-[0.8fr_0.5fr_1.4fr] sm:items-baseline sm:gap-4">
                    <span className="text-[13px] font-bold text-ink">{finding.label}</span>
                    <span
                      className={
                        finding.tone === "fix"
                          ? "font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-indigo"
                          : "font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-alert"
                      }
                    >
                      {finding.value}
                    </span>
                    <span className="text-[13px] leading-[1.5] text-smoke">{finding.note}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-chalk px-6 py-4">
                <p className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-smoke">
                  Illustrative example — not a client site
                </p>
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-indigo">
                  The WU Studios
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-[52ch] text-[14px] leading-[1.6] text-smoke">
              Your teardown is written about <strong className="font-semibold text-ink">your</strong>{" "}
              site — its pages, its customers, its checkout. The example above just shows the shape
              of the document.
            </p>
          </div>
        </div>
      </section>

      {/* Closing note */}
      <section className="on-dark relative overflow-hidden bg-ink px-pad py-section text-chalk">
        <div aria-hidden className="gridlines pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-ash">
              <span className="mr-2 text-lime">(04)</span> Our promise
            </p>
            <blockquote className="mt-5 max-w-[22ch] font-display text-[clamp(38px,6.2vw,108px)] uppercase leading-[0.86] text-chalk">
              We&rsquo;ll tell you what&rsquo;s broken —{" "}
              <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
                even if you never hire us.
              </em>
            </blockquote>
          </div>
          <div className="max-w-[38ch]">
            <p className="text-lead text-chalk/80">
              If a fix sprint gets you further than a rebuild, that&rsquo;s what we&rsquo;ll say.
              If a template would do, we&rsquo;ll tell you that too.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button href="#request" variant="solid">
                Get a free teardown <span aria-hidden>→</span>
              </Button>
              <Button href="/start" variant="outline">
                Request a quote
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
