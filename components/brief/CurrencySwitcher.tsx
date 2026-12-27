"use client";

import { chipClasses } from "@/components/ui/Chip";
import { currencyMeta, type Currency } from "@/lib/brief/schema";
import { useCurrencyStore } from "@/lib/store/currency";
import { cn } from "@/lib/utils";

const ORDER: readonly Currency[] = ["NGN", "EUR", "USD"];

/** Small segmented control that overrides the detected budget currency. */
export function CurrencySwitcher({
  size = "md",
  className,
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const currency = useCurrencyStore((s) => s.currency);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);

  return (
    <div
      role="group"
      aria-label="Budget currency"
      className={cn("inline-flex flex-wrap items-center gap-1.5", className)}
    >
      {ORDER.map((code) => {
        const active = currency === code;
        const { symbol, label } = currencyMeta[code];
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            aria-label={`Show budget in ${label} (${code})`}
            title={`${label} (${code})`}
            onClick={() => setCurrency(code)}
            className={cn(
              chipClasses({ tone: active ? "lime" : "outline-light" }),
              active && "border-lime bg-lime text-ink",
              "cursor-pointer hover:border-chalk/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime",
              size === "sm"
                ? "h-6 gap-1 px-2 font-mono text-[9px] font-medium tracking-[0.08em]"
                : "h-7 gap-1.5 px-2.5 font-mono text-[10px] font-medium tracking-[0.08em]",
            )}
          >
            <span aria-hidden className="font-body text-[1.15em] font-bold leading-none">
              {symbol}
            </span>
            {code}
          </button>
        );
      })}
    </div>
  );
}
