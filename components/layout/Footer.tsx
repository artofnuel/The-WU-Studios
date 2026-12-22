import Link from "next/link";

import { FooterBriefForm } from "@/components/brief/FooterBriefForm";
import { Clock } from "@/components/layout/Clock";
import { Button, LinkArrow } from "@/components/ui/Button";
import { LiveDot } from "@/components/ui/Chip";
import { site } from "@/lib/site";
import type { SiteSettings } from "@/lib/content/types";

/** Bone strip with an ink staircase silhouette — steps rise left → right. */
export function StaircaseDivider() {
  return (
    <div aria-hidden className="bg-bone">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[clamp(50px,8vw,130px)] w-full"
      >
        <path
          fill="var(--ink)"
          d="M0 120V108H220V88H440V66H660V44H880V22H1100V0H1440V120Z"
        />
      </svg>
    </div>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  const socials = [
    { label: "Instagram", href: settings.instagram },
    { label: "LinkedIn", href: settings.linkedin },
    { label: "Behance", href: settings.behance },
  ].filter((s) => s.href);

  return (
    <>
      <StaircaseDivider />
      <footer id="contact" className="on-dark bg-ink text-chalk">
        <div className="px-pad pt-[clamp(56px,7vw,112px)]">
          {/* CTA row */}
          <div className="grid gap-x-[clamp(28px,5vw,96px)] gap-y-12 border-b border-line-l pb-[clamp(48px,6vw,96px)] lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="eyebrow mb-6 text-ash">
                <span className="mr-2 text-lime">(07)</span> Start a brief
              </p>
              <h2 className="font-display text-[clamp(56px,9.6vw,168px)] uppercase leading-[0.82] tracking-[-0.005em] text-chalk">
                Let&rsquo;s{" "}
                <em className="font-cond font-extrabold lowercase italic tracking-normal text-lime">
                  build.
                </em>
              </h2>
              <p className="mt-7 max-w-[40ch] text-lead text-chalk/80">
                Tell us where you are — ideating, building or marketing. Every step of the way.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Button href={site.navCta.href} variant="solid">
                  {site.navCta.label}
                </Button>
                <LinkArrow href="/teardown" className="text-chalk">
                  Get a free teardown
                </LinkArrow>
              </div>
              <div className="mt-8">
                <LiveDot>{settings.availability}</LiveDot>
              </div>
            </div>

            <div className="min-w-0">
              <FooterBriefForm />
            </div>
          </div>

          {/* Link grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-line-l py-[clamp(36px,4vw,64px)] md:grid-cols-4">
            <FooterColumn title="Menu">
              <li>
                <Link href="/work" className="footer-link">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-link">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/process" className="footer-link">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/studio" className="footer-link">
                  Studio
                </Link>
              </li>
              <li>
                <Link href="/start" className="footer-link">
                  Start a brief
                </Link>
              </li>
            </FooterColumn>

            <FooterColumn title="Follow">
              {socials.length > 0 ? (
                socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                      {s.label} <span aria-hidden>↗</span>
                    </a>
                  </li>
                ))
              ) : (
                <li className="font-mono text-[11px] uppercase tracking-[0.1em] text-smoke">
                  Handles coming soon
                </li>
              )}
              <li>
                <a href={`mailto:${settings.email}`} className="footer-link">
                  Email
                </a>
              </li>
            </FooterColumn>

            <FooterColumn title="Based in">
              <li className="font-body text-[15px] normal-case tracking-normal text-chalk/85">
                {site.contact.city}
              </li>
              <li className="font-body text-[15px] normal-case tracking-normal text-chalk/85">
                {settings.location}
              </li>
            </FooterColumn>

            <FooterColumn title="Studio time">
              <li className="font-display text-[38px] leading-none tracking-[0.01em] text-chalk sm:text-[44px]">
                <Clock timeZone={settings.timeZone} />
              </li>
              <li className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
                {settings.timeZone.replace("_", " ")}
              </li>
            </FooterColumn>
          </div>

          {/* Giant masked wordmark */}
          <div aria-hidden className="overflow-hidden pt-[clamp(24px,3vw,48px)]">
            <p className="translate-y-[0.1em] whitespace-nowrap text-center font-display text-footer uppercase text-chalk">
              WU Studios
            </p>
          </div>

          {/* Base row */}
          <div className="flex flex-col gap-3 border-t border-line-l py-6 pb-8 md:flex-row md:items-center md:justify-between">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ash">
              © {site.copyrightYear} {site.name}. With Us is With You — every step of the way.
            </p>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ash">
              Ideate <span className="text-lime">→</span> Build &amp; manage{" "}
              <span className="text-lime">→</span> Market
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-4 text-ash">{title}</h3>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}
