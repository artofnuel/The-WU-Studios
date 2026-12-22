import Image from "next/image";

import type { ProjectImage } from "@/lib/content/types";
import { cn } from "@/lib/utils";

/**
 * Browser frame — every screenshot on the site sits inside one of these
 * (foundation §5.4). When no capture exists yet, pass children as a placeholder.
 */
export function Frame({
  url,
  image,
  note,
  tone = "dark",
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 46vw, 92vw",
  priority = false,
  label,
  children,
}: {
  url: string;
  image?: ProjectImage | null;
  note?: string;
  tone?: "dark" | "light";
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Accessible description when the body is a decorative placeholder */
  label?: string;
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  const hasImage = Boolean(image?.url);

  return (
    <figure
      className={cn(
        "m-0 overflow-hidden rounded-[12px] border",
        dark
          ? "border-line-l bg-ink-2 shadow-frame"
          : "border-line bg-sand shadow-frame-light",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-[34px] items-center gap-2.5 border-b px-3 sm:h-[38px]",
          dark ? "border-line-l bg-ink-2" : "border-line bg-chalk",
        )}
      >
        <span
          aria-hidden
          className="rounded bg-lime px-[5px] pb-[2px] pt-[3px] font-display text-[13px] leading-none tracking-[0.01em] text-ink"
        >
          WU
        </span>
        <span
          className={cn(
            "min-w-0 flex-1 truncate rounded-full border px-[11px] py-[6px] font-mono text-[10px] font-medium leading-none tracking-[0.04em]",
            dark ? "border-line-l text-ash" : "border-line text-smoke",
          )}
        >
          {url}
        </span>
        <span aria-hidden className="flex shrink-0 gap-1.5 pl-1">
          <span className={cn("h-1.5 w-1.5 rounded-full", dark ? "bg-chalk/25" : "bg-ink/20")} />
          <span className={cn("h-1.5 w-1.5 rounded-full", dark ? "bg-chalk/25" : "bg-ink/20")} />
          <span className={cn("h-1.5 w-1.5 rounded-full", dark ? "bg-chalk/25" : "bg-ink/20")} />
        </span>
      </div>

      <div
        className="relative aspect-[16/10] overflow-hidden bg-sand"
        {...(label ? { role: "img", "aria-label": label } : {})}
      >
        {hasImage && image ? (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn("object-cover object-top", imageClassName)}
          />
        ) : (
          children
        )}

        {note ? (
          <span className="absolute bottom-2.5 right-2.5 z-10 rounded-md bg-ink/85 px-2.5 py-1.5 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.08em] text-chalk">
            {note}
          </span>
        ) : null}
      </div>
    </figure>
  );
}
