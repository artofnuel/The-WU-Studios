import type { Metadata } from "next";

import { BriefForm } from "@/components/brief/BriefForm";
import { LiveDot } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import { briefSteps } from "@/lib/brief/schema";
import { whatsappLabel } from "@/components/ui/ContactLinks";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Tell us where you are — ideating, building or marketing. Send a short brief and get a scoped quote from The WU Studios, plus a private shareable link and PDF.",
  alternates: { canonical: "/start" },
};

function QuickQuestion() {
  const href = whatsappHref();
  if (!href) return null;
  return (
    <p>
      Quick question first?{" "}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-chalk underline decoration-line-l underline-offset-4 transition-colors hover:text-lime"
      >
        {whatsappLabel}
      </a>
    </p>
  );
}

export default function StartPage() {
  return (
    <section className="on-dark relative overflow-hidden bg-ink px-pad pb-section pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))] text-chalk">
      <div
        aria-hidden
        className="gridlines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[15%] top-[20%] h-[48vw] w-[48vw] rounded-full bg-[radial-gradient(circle,rgba(59,59,245,0.22)_0%,transparent_66%)]"
      />

      <div className="relative">
        <SectionHead
          label="Request a quote"
          meta={
            <>
              <LiveDot>Open for builds</LiveDot>
              <span className="hidden sm:inline">Scoped quotes · No obligation</span>
            </>
          }
        />

        <div className="mt-8 grid gap-x-[clamp(32px,5vw,88px)] gap-y-12 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left: pitch + steps */}
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)] lg:self-start">
            <h1 className="font-display text-[clamp(44px,6.4vw,104px)] uppercase leading-[0.86] tracking-[-0.005em] text-chalk">
              Tell us where{" "}
              <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
                you are.
              </em>
            </h1>
            <p className="mt-7 max-w-[44ch] text-lead text-chalk/85">
              Ideating, building or marketing — it starts with a short brief. Two minutes now, and
              we come back with questions or a scoped quote.
            </p>

            <ol className="mt-10 border-t border-line-l">
              {briefSteps.map((s, i) => (
                <li
                  key={s.id}
                  className="flex items-baseline gap-4 border-b border-line-l py-4"
                >
                  <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[22px] uppercase leading-none text-chalk">
                    {s.label}
                  </span>
                  <span className="ml-auto text-right font-body text-[13px] text-ash">
                    {s.hint}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-2 text-[14px] leading-[1.6] text-ash">
              <p>
                Prefer email?{" "}
                <a
                  href={`mailto:${site.contact.email}`}
                  className="text-chalk underline decoration-line-l underline-offset-4 transition-colors hover:text-lime"
                >
                  {site.contact.email}
                </a>
              </p>
              <div className="hidden lg:block">
                <QuickQuestion />
              </div>
              <p>Every quote is scoped to the work. No templates, no pressure, no lock-in.</p>
            </div>
          </div>

          {/* Right: the form */}
          <div className="min-w-0">
            <BriefForm />
            <div className="mt-6 text-[14px] leading-[1.6] text-ash lg:hidden">
              <QuickQuestion />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
