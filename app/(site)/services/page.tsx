import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/layout/PageHero";
import { JsonLd, faqSchema, serviceSchema } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { FromPrice } from "@/components/ui/FromPrice";
import { quoteFactors, serviceFaqs, servicePackages } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Ideation & consultation, web building & management, digital marketing & growth. Three packages, seven stations, one journey — request a scoped quote from The WU Studios.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const stationCount = servicePackages.reduce((total, pkg) => total + pkg.services.length, 0);

  return (
    <>
      <JsonLd data={serviceSchema(servicePackages)} />
      <JsonLd data={faqSchema(serviceFaqs)} />
      <PageHero
        label="Services"
        meta={
          <>
            <span>3 packages</span>
            <span className="hidden sm:inline">Starting prices · fixed quotes</span>
          </>
        }
        title={
          <>
            The{" "}
            <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
              route.
            </em>
          </>
        }
        lead={
          <>
            Three packages, {stationCount} stations, one journey. Start anywhere: with an idea,
            a build or a site that needs more customers.
          </>
        }
        aside={
          <div className="flex flex-wrap items-center gap-2">
            {servicePackages.map((pkg) => (
              <Link
                key={pkg.slug}
                href={`#${pkg.slug}`}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-line-l px-[15px] font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.09em] text-chalk no-underline transition-colors hover:border-lime hover:text-lime"
              >
                <span className="font-mono font-medium text-lime">{pkg.number}</span>
                {pkg.name}
              </Link>
            ))}
          </div>
        }
      />

      <section className="bg-bone px-pad pb-section pt-[clamp(40px,5vw,80px)] text-ink">
        <div className="flex flex-col gap-14">
          {servicePackages.map((pkg) => (
            <article key={pkg.slug} id={pkg.slug} className="scroll-mt-[calc(var(--nav-h)+24px)] border-t border-line pt-8">
              <div className="grid gap-x-[clamp(28px,5vw,80px)] gap-y-8 lg:grid-cols-[0.85fr_1.15fr]">
                {/* Package summary */}
                <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)] lg:self-start">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-indigo">
                      ({pkg.number})
                    </span>
                    <span className="eyebrow text-smoke">Package</span>
                  </div>
                  <h2 className="mt-4 font-display text-[clamp(36px,4.6vw,72px)] uppercase leading-[0.9] text-ink">
                    {pkg.display[0]}
                    <br />
                    <em className="font-cond font-extrabold lowercase italic tracking-normal text-indigo">
                      {pkg.display[1]}
                    </em>
                  </h2>
                  <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.6] text-smoke">{pkg.forWhom}</p>
                  <FromPrice slug={pkg.slug} detailed className="mt-5 max-w-[46ch] text-ink" />

                  <div className="mt-6 flex flex-wrap gap-2">
                    <Chip tone="active" className="h-auto min-h-9 max-w-full py-2 leading-[1.25] whitespace-normal">
                      {pkg.timeline}
                    </Chip>
                    <Chip>{pkg.shape}</Chip>
                  </div>

                  <p className="eyebrow mt-6 border-t border-line pt-5 text-smoke">What it can include</p>
                  <ul className="mt-3 space-y-2.5">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-[14px] leading-[1.5] text-ink/85">
                        <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-indigo" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Button href={`/start?package=${pkg.slug}`} variant="ink">
                      Request a quote <span aria-hidden>→</span>
                    </Button>
                  </div>
                </div>

                {/* Services in the package */}
                <div className="border-t border-line lg:border-t-0">
                  {pkg.services.map((service, i) => (
                    <section
                      key={service.name}
                      className="border-b border-line py-7 first:pt-0 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-indigo">
                          {pkg.number}.{i + 1}
                        </span>
                        <Chip tone="lime" className="h-6 px-2.5 text-[9px]">
                          {service.station}
                        </Chip>
                      </div>
                      <h3 className="mt-3 font-display text-[clamp(26px,3vw,44px)] uppercase leading-[0.95] text-ink">
                        {service.name}
                      </h3>
                      <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.6] text-smoke">
                        {service.description}
                      </p>

                      <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                        <div>
                          <p className="eyebrow text-smoke">You get</p>
                          <ul className="mt-2 space-y-1.5">
                            {service.deliverables.map((d) => (
                              <li key={d} className="flex gap-2.5 text-[13px] leading-[1.5] text-ink/85">
                                <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-lime" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="eyebrow text-smoke">Good for</p>
                          <p className="mt-2 text-[14px] leading-[1.55] text-ink/85">{service.goodFor}</p>
                        </div>
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quote factors */}
        <div className="mt-[clamp(56px,7vw,112px)] rounded-frame bg-ink p-[clamp(20px,3.4vw,48px)] text-chalk">
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-ash">
                <span className="mr-2 text-lime">(04)</span> What affects your quote
              </p>
              <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,64px)] uppercase leading-[0.9] text-chalk">
                A starting price.
                <br />
                <em className="font-cond font-extrabold lowercase italic text-lime">An honest scope.</em>
              </h2>
              <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.6] text-chalk/75">
                &ldquo;From&rdquo; prices cover the smallest version of each package. Your quote depends
                on these five things. Send the brief and we&rsquo;ll put a number and a date on it.
              </p>
            </div>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {quoteFactors.map(([label, copy], i) => (
                <div key={label} className="border-t border-line-l pt-3">
                  <dt className="flex items-baseline gap-2 font-body text-[15px] font-bold text-chalk">
                    <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-lime">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {label}
                  </dt>
                  <dd className="mt-1.5 text-[13px] leading-[1.55] text-chalk/70">{copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-[clamp(48px,6vw,96px)] grid gap-x-[clamp(28px,5vw,80px)] gap-y-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow text-smoke">
              <span className="mr-2 text-indigo">(05)</span> Straight answers
            </p>
            <h2 className="mt-4 font-display text-[clamp(34px,4.2vw,60px)] uppercase leading-[0.9] text-ink">
              Questions,
              <br />
              <em className="font-cond font-extrabold lowercase italic text-indigo">answered.</em>
            </h2>
          </div>
          <div className="border-t border-line">
            {serviceFaqs.map((faq) => (
              <details key={faq.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 font-body text-[16px] font-bold leading-snug text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span
                    aria-hidden
                    className="shrink-0 font-display text-[20px] leading-none text-indigo transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-[14px] leading-[1.6] text-smoke">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-[clamp(48px,6vw,96px)] flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-[clamp(28px,3.6vw,52px)] uppercase leading-[0.92] text-ink">
              Not sure which package?
            </p>
            <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.6] text-smoke">
              Start with a free teardown. We&rsquo;ll tell you what we&rsquo;d fix first, even if
              it&rsquo;s not with us. No site yet? Send a brief.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button href={site.navCta.href} variant="ink">
              {site.navCta.label} <span aria-hidden>→</span>
            </Button>
            <Button href={site.quoteCta.href} variant="outline" className="text-ink">
              {site.quoteCta.label}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
