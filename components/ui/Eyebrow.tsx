import { cn } from "@/lib/utils";

/** Small mono metadata line — e.g. "(01) The belief · WITH US IS WITH YOU." */
export function Eyebrow({
  index,
  children,
  className,
  as: Tag = "div",
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
  as?: "div" | "p" | "span";
}) {
  return (
    <Tag className={cn("eyebrow flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      {index ? <span className="text-indigo">({index})</span> : null}
      <span>{children}</span>
    </Tag>
  );
}

type SectionTone = "on-dark" | "on-light" | "on-indigo";

const toneStyles: Record<SectionTone, { text: string; line: string; index: string }> = {
  "on-dark": { text: "text-ash", line: "border-line-l", index: "text-lime" },
  "on-light": { text: "text-smoke", line: "border-line", index: "text-indigo" },
  "on-indigo": { text: "text-chalk/80", line: "border-line-l", index: "text-lime" },
};

/** Hairline row above a section: (index) + label on the left, meta on the right. */
export function SectionHead({
  index,
  label,
  meta,
  tone = "on-dark",
  className,
}: {
  index?: string;
  label: string;
  meta?: React.ReactNode;
  tone?: SectionTone;
  className?: string;
}) {
  const t = toneStyles[tone];
  return (
    <div
      className={cn(
        "eyebrow flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b pb-4",
        t.line,
        t.text,
        className,
      )}
    >
      <span className="flex items-center gap-2">
        {index ? <span className={t.index}>({index})</span> : null}
        <span>{label}</span>
      </span>
      {meta ? <span className="flex items-center gap-6">{meta}</span> : null}
    </div>
  );
}
