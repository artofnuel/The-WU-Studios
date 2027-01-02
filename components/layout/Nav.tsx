"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { getLenis } from "@/components/motion/MotionProvider";
import { Clock } from "@/components/layout/Clock";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { LiveDot } from "@/components/ui/Chip";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { site } from "@/lib/site";
import { useUiStore } from "@/lib/store/ui";
import { cn } from "@/lib/utils";

export function Nav({ availability, timeZone }: { availability: string; timeZone: string }) {
  const menuOpen = useUiStore((s) => s.menuOpen);
  const setMenuOpen = useUiStore((s) => s.setMenuOpen);
  const [scrolled, setScrolled] = useState(false);

  // Solid bar once the page has moved past the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + Esc to close while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [menuOpen, setMenuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-nav border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-brand-out",
          solid
            ? "border-line-l bg-ink/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="relative flex h-full items-center justify-between gap-6 px-pad">
          <BrandMark onClick={() => setMenuOpen(false)} />

          {/* Desktop links — pathname is runtime data under Cache Components,
              so the active state streams in via its own Suspense boundary. */}
          <Suspense fallback={<DesktopLinks pathname={null} />}>
            <DesktopLinksWithPath />
          </Suspense>

          <div className="flex items-center gap-3 sm:gap-5">
            <LiveDot className="hidden 2xl:inline-flex">{availability}</LiveDot>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ash lg:inline-flex">
              Studio <Clock timeZone={timeZone} />
            </span>
            <Button
              href={site.navCta.href}
              variant="solid"
              size="sm"
              className="hidden sm:inline-flex"
            >
              {site.navCta.shortLabel}
            </Button>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative z-50 inline-flex h-11 items-center gap-2.5 rounded-full border border-line-l px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-chalk transition-colors duration-300 hover:border-lime hover:text-lime lg:hidden"
            >
              <span aria-hidden className="relative flex h-3 w-4 flex-col justify-between">
                <span
                  className={cn(
                    "block h-[1.5px] w-full bg-current transition-transform duration-350 ease-brand-out",
                    menuOpen && "translate-y-[5.25px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "block h-[1.5px] w-full bg-current transition-opacity duration-200",
                    menuOpen && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "block h-[1.5px] w-full bg-current transition-transform duration-350 ease-brand-out",
                    menuOpen && "-translate-y-[5.25px] -rotate-45",
                  )}
                />
              </span>
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        availability={availability}
        timeZone={timeZone}
      />
    </>
  );
}

function DesktopLinksWithPath() {
  const pathname = usePathname();
  return <DesktopLinks pathname={pathname} />;
}

function DesktopLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav
      aria-label="Primary"
      className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex"
    >
      {site.nav.map((item) => {
        const isHash = item.href.includes("#");
        const active =
          pathname !== null &&
          !isHash &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative py-2 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.14em] no-underline transition-colors duration-300",
              active ? "text-lime" : "text-chalk/80 hover:text-chalk",
            )}
          >
            {item.label}
            <span
              aria-hidden
              className={cn(
                "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-lime transition-transform duration-350 ease-brand-out group-hover:scale-x-100",
                active && "scale-x-100",
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}

function MobileMenu({
  open,
  onClose,
  availability,
  timeZone,
}: {
  open: boolean;
  onClose: () => void;
  availability: string;
  timeZone: string;
}) {
  const firstLinkRef = (node: HTMLAnchorElement | null) => {
    if (node && open) window.setTimeout(() => node.focus({ preventScroll: true }), 60);
  };

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!open}
      className="gridlines fixed inset-x-0 bottom-0 top-0 z-40 flex flex-col overflow-y-auto bg-ink px-pad pb-10 pt-[calc(var(--nav-h)+28px)] lg:hidden"
    >
      <nav aria-label="Mobile" className="flex flex-col">
        {site.nav.map((item, i) => (
          <Link
            key={item.href}
            ref={i === 0 ? firstLinkRef : undefined}
            href={item.href}
            onClick={onClose}
            className="group flex items-baseline gap-4 border-b border-line-l py-[14px] no-underline"
          >
            <span className="w-7 shrink-0 font-mono text-[11px] font-medium tracking-[0.12em] text-lime">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-[clamp(40px,11vw,76px)] uppercase leading-[0.9] text-chalk transition-colors duration-300 group-hover:text-lime">
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      <div className="mt-8 flex flex-col gap-5">
        <Button href={site.navCta.href} variant="solid" onClick={onClose} className="w-full">
          {site.navCta.label}
        </Button>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <LiveDot>{availability}</LiveDot>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ash">
            Studio <Clock timeZone={timeZone} />
          </span>
        </div>
        <a
          href={`mailto:${site.contact.email}`}
          className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ash underline decoration-line-l underline-offset-4 transition-colors hover:text-chalk"
        >
          {site.contact.email}
        </a>
        <ContactLinks className="text-chalk" />
      </div>
    </div>
  );
}
