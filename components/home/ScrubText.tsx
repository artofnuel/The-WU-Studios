"use client";

import { useRef } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface ScrubSegment {
  text: string;
  className?: string;
}

/**
 * Word-by-word scroll-scrubbed statement (foundation §6.2 #3): words fade from
 * 14% to full opacity as the block travels up the viewport. Static when the
 * user prefers reduced motion.
 */
export function ScrubText({
  segments,
  className,
  as: Tag = "h2",
}: {
  segments: ScrubSegment[];
  className?: string;
  as?: "h1" | "h2" | "p";
}) {
  const scope = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const words = root.querySelectorAll<HTMLElement>("[data-scrub-word]");
        if (!words.length) return;
        gsap.set(words, { opacity: 0.14 });
        gsap.to(words, {
          opacity: 1,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: root,
            start: "top 82%",
            end: "bottom 52%",
            scrub: 0.4,
          },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  let key = 0;
  return (
    <Tag ref={scope as never} className={className}>
      {segments.map((segment) => {
        const words = segment.text.split(/\s+/).filter(Boolean);
        return (
          <span key={key++} className={segment.className}>
            {words.map((word, i) => (
              <span key={`${word}-${i}`}>
                <span data-scrub-word className={cn("inline-block")}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
