import { cn } from "@/lib/utils";

export type ChipTone = "default" | "active" | "live" | "indigo" | "lime" | "outline-light";

const toneClasses: Record<ChipTone, string> = {
  default: "border-line bg-chalk text-ink",
  active: "border-ink bg-ink text-chalk",
  live: "border-lime bg-lime font-mono font-medium tracking-[0.08em] text-ink before:h-1.5 before:w-1.5 before:rounded-full before:bg-ink before:content-['']",
  indigo: "border-indigo bg-indigo text-chalk",
  lime: "border-ink bg-ink text-lime",
  "outline-light": "border-line-l bg-transparent text-chalk",
};

/** Shared chip classes — also used on interactive filter buttons. */
export function chipClasses({
  tone = "default",
  className,
}: {
  tone?: ChipTone;
  className?: string;
} = {}) {
  return cn(
    "inline-flex h-9 items-center gap-2 rounded-full border px-[15px] font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.09em] whitespace-nowrap transition-colors duration-250 ease-brand-out",
    toneClasses[tone],
    className,
  );
}

interface ChipProps {
  children: React.ReactNode;
  tone?: ChipTone;
  className?: string;
  title?: string;
}

export function Chip({ children, tone = "default", className, title }: ChipProps) {
  return (
    <span className={chipClasses({ tone, className })} title={title}>
      {children}
    </span>
  );
}

/** ● live indicator — small mono label with pulsing lime dot */
export function LiveDot({
  children = "Open for builds",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.1em] text-lime", className)}>
      <span
        aria-hidden
        className="h-[7px] w-[7px] rounded-full bg-lime shadow-[0_0_0_4px_rgba(200,242,78,0.16)] motion-safe:animate-[pulse-dot_2.4s_ease-in-out_infinite]"
      />
      {children}
    </span>
  );
}
