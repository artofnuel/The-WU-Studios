"use client";

import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenisInstance: Lenis | null = null;

/** Access the active Lenis instance (e.g. to pause while the mobile menu is open). */
export function getLenis() {
  return lenisInstance;
}

/**
 * Lenis smooth scroll wired into GSAP's ticker so ScrollTrigger and Lenis share
 * one clock. Disabled entirely under prefers-reduced-motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: { offset: -76 },
      });
      lenisInstance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };

    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      tick = null;
      lenis?.destroy();
      lenis = null;
      lenisInstance = null;
    };

    const sync = () => (reduce.matches ? stop() : start());
    sync();
    reduce.addEventListener("change", sync);

    return () => {
      reduce.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <>
      {children}
      {/* Pathname is runtime data under Cache Components — isolate it in Suspense. */}
      <Suspense fallback={null}>
        <RouteScrollReset />
      </Suspense>
    </>
  );
}

/** New route → jump to the top; hash targets are handled by Lenis anchors. */
function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
