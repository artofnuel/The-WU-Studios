import { PromiseCards } from "@/components/home/Company";
import { ScrubText } from "@/components/home/ScrubText";
import { LinkArrow } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Eyebrow";

/** (04) The belief — bone. Scrubbed statement, the Emmanuel note and the three studio promises. */
export function Belief() {
  return (
    <section id="belief" className="bg-bone px-pad py-section text-ink">
      <SectionHead
        tone="on-light"
        index="04"
        label="The belief"
        meta={<span className="hidden sm:inline">With Us is With You</span>}
      />

      <ScrubText
        className="mt-8 font-display text-[clamp(38px,6.4vw,118px)] uppercase leading-[0.9] tracking-[-0.005em] text-ink"
        segments={[
          { text: "Most small brands don't have a marketing problem." },
          {
            text: "They have a foundation problem.",
            className:
              "font-cond font-extrabold lowercase italic tracking-normal text-indigo",
          },
        ]}
      />

      <div className="mt-12 grid gap-x-[clamp(28px,5vw,80px)] gap-y-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="max-w-[46ch] text-lead text-ink/80">
            A site that loads slowly. A checkout that asks too much. A brand that looks like
            everyone else&rsquo;s. No amount of ads fixes that.
          </p>
          <LinkArrow href="/studio" className="mt-7 text-ink">
            Meet the studio
          </LinkArrow>
        </div>

        <div className="rounded-frame border border-line bg-chalk p-[clamp(20px,2.6vw,32px)]">
          <p className="eyebrow text-smoke">
            <span className="mr-2 text-indigo">Why &ldquo;WU&rdquo;</span>
          </p>
          <p className="mt-3 font-display text-[clamp(26px,2.8vw,40px)] uppercase leading-[0.95] text-ink">
            WU is short for With Us.
          </p>
          <p className="mt-3 text-[15px] leading-[1.65] text-smoke">
            It comes from Emmanuel — <em className="text-ink">God with us.</em> Not a slogan on a
            wall: a way of working. He didn&rsquo;t leave us to figure it out alone, and we
            won&rsquo;t leave you alone in yours.
          </p>
        </div>
      </div>

      <PromiseCards />
    </section>
  );
}
