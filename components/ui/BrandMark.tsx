import Link from "next/link";

import { cn } from "@/lib/utils";

/** Brand lockup: lime WU tile + "The WU Studios" (optional sub-label). */
export function BrandMark({
  className,
  onClick,
  sub,
}: {
  className?: string;
  onClick?: () => void;
  sub?: string;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="The WU Studios — home"
      className={cn("inline-flex shrink-0 items-center gap-3 no-underline", className)}
    >
      <span
        aria-hidden
        className="inline-flex items-center rounded-md bg-lime px-[9px] pb-[5px] pt-[7px] font-display text-[26px] leading-[0.8] tracking-[-0.01em] text-ink"
      >
        WU
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[17px] uppercase leading-none tracking-[0.02em] text-chalk">
          The WU Studios
        </span>
        {sub ? (
          <span className="mt-[5px] font-mono text-[9px] font-medium uppercase leading-none tracking-[0.16em] text-ash">
            {sub}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
