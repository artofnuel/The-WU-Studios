"use client";

import { useRef } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Hero entrance — masked line reveal + frame rise. Server-rendered markup stays
 * fully visible without JS; GSAP only takes over once mounted (and skips
 * everything under prefers-reduced-motion).
 */
export function HeroIntro({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-hero-line]", {
          yPercent: 112,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.09,
          delay: 0.08,
        });
        gsap.from("[data-hero-frame]", {
          y: 40,
          autoAlpha: 0,
          duration: 1.25,
          ease: "expo.out",
          delay: 0.32,
        });
        gsap.from("[data-hero-fade]", {
          y: 18,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.07,
          delay: 0.42,
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
