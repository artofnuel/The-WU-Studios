"use client";

import { useEffect } from "react";

import { fromPrice, fromPrices, type SitePackage } from "@/lib/site";
import { useCurrencyStore } from "@/lib/store/currency";
import { cn } from "@/lib/utils";

/**
 * Starting price in the visitor's currency. The lines keep their space but stay hidden
 * until the currency is known. Archivo on purpose: the display and mono fonts have no ₦.
 */
export function FromPrice({
  slug,
  detailed = false,
  className,
}: {
  slug: SitePackage["slug"];
  /** Adds the small print on what the price covers */
  detailed?: boolean;
  className?: string;
}) {
  const currency = useCurrencyStore((s) => s.currency);
  const ready = useCurrencyStore((s) => s.ready);
  const initialize = useCurrencyStore((s) => s.initialize);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const { price, extra } = fromPrice(slug, currency);
  const { note, extraNote } = fromPrices[slug];
  const hidden = !ready && "invisible";
  const small = "mt-1.5 text-[13px] leading-[1.55] opacity-75";

  return (
    <div data-from-price={slug} className={cn("font-body", className)}>
      <p className={cn("text-[20px] font-semibold leading-snug", hidden)}>{price}</p>
      {detailed ? <p className={small}>{note}</p> : null}
      {extra ? (
        <p className={cn("mt-2 text-[14px] font-semibold leading-snug", hidden)}>{extra}</p>
      ) : null}
      {detailed && extraNote ? <p className={small}>{extraNote}</p> : null}
    </div>
  );
}
