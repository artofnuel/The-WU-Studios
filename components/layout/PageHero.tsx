import { SectionHead } from "@/components/ui/Eyebrow";

/** Shared ink page header for inner pages. */
export function PageHero({
  label,
  meta,
  title,
  lead,
  aside,
}: {
  label: string;
  meta?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink px-pad pb-[clamp(48px,6vw,96px)] pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))] text-chalk">
      <div
        aria-hidden
        className="gridlines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />
      <div className="relative">
        <SectionHead label={label} meta={meta} />
        <div className="mt-7 grid gap-x-12 gap-y-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h1 className="font-display text-[clamp(52px,9.6vw,176px)] uppercase leading-[0.84] tracking-[-0.005em] text-chalk">
            {title}
          </h1>
          {lead ? <p className="max-w-[48ch] text-lead text-chalk/85 lg:justify-self-end">{lead}</p> : null}
        </div>
        {aside ? <div className="mt-8">{aside}</div> : null}
      </div>
    </section>
  );
}
