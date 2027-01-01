import { LinkArrow } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Eyebrow";
import { FromPrice } from "@/components/ui/FromPrice";
import { site } from "@/lib/site";

/** (03) The route — ink. Three package cards; /services has the full detail. */
export function TheRoute() {
  return (
    <section id="route" className="on-dark relative overflow-hidden bg-ink px-pad py-section text-chalk">
      <div
        aria-hidden
        className="gridlines pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <div className="relative">
        <SectionHead
          tone="on-dark"
          index="03"
          label="The route"
          meta={<span>{site.packages.length} packages</span>}
        />

        <div className="mt-8 grid gap-x-[clamp(28px,5vw,80px)] gap-y-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h2 className="font-display text-[clamp(38px,5.8vw,100px)] uppercase leading-[0.88] text-chalk">
            Three packages.{" "}
            <em className="inline-block font-cond font-extrabold lowercase italic tracking-normal text-lime">
              One journey.
            </em>
          </h2>
          <p className="max-w-[46ch] text-lead text-chalk/80 lg:justify-self-end lg:pb-2">
            Start anywhere: with an idea, a build or a site that needs more customers. Every quote is
            fixed and in writing before we start.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-frame border border-line-l bg-line-l lg:grid-cols-3">
          {site.packages.map((pkg) => (
            <li key={pkg.slug} className="flex flex-col bg-ink-2 p-[clamp(20px,2.6vw,34px)]">
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-lime">
                {pkg.number}
              </span>
              <h3 className="mt-5 font-display text-[clamp(28px,2.6vw,40px)] uppercase leading-[0.95] text-chalk">
                {pkg.name}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-chalk/75">{pkg.line}</p>
              <FromPrice slug={pkg.slug} className="mt-5 text-chalk" />
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-auto lg:pt-7">
                <LinkArrow href={`/start?package=${pkg.slug}`} className="text-lime">
                  <span>
                    Request a quote<span className="sr-only"> for {pkg.name}</span>
                  </span>
                </LinkArrow>
                <LinkArrow href={`/services#${pkg.slug}`} className="text-chalk">
                  <span>
                    What&rsquo;s included<span className="sr-only"> in {pkg.name}</span>
                  </span>
                </LinkArrow>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
