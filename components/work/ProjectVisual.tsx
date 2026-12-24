import type { Project } from "@/lib/content/types";
import { cn } from "@/lib/utils";

import { Frame } from "@/components/ui/Frame";
import {
  PreviewMock,
  projectContent,
  projectPalettes,
  type PreviewSlug,
} from "@/components/ui/ProjectPreview";

const KNOWN: PreviewSlug[] = [
  "lovenvows",
  "lamide-johnson",
  "nf-aware-nigeria",
  "aquatec",
  "n-tier",
  "raum",
];

/** Map a project slug onto one of the art-directed stand-in palettes. */
export function previewSlugFor(slug: string): PreviewSlug {
  return (KNOWN as string[]).includes(slug) ? (slug as PreviewSlug) : "lovenvows";
}

export function frameUrlFor(project: Project) {
  return (project.liveUrl || "https://lovenvows.com").replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** Browser-framed hero / cover. Real Sanity screenshot when present, stand-in otherwise. */
export function ProjectFrame({
  project,
  className,
  sizes,
  priority = false,
  image,
  note,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Override the image (e.g. a gallery frame) */
  image?: Project["cover"];
  note?: string;
}) {
  const chosen = image ?? project.cover;
  const hasImage = Boolean(chosen?.url);
  return (
    <Frame
      url={frameUrlFor(project)}
      image={chosen}
      priority={priority}
      sizes={sizes}
      note={note}
      className={className}
      label={
        hasImage
          ? undefined
          : `${project.title} website preview: ${project.tagline || project.title}`
      }
    >
      <PreviewMock slug={previewSlugFor(project.slug)} />
    </Frame>
  );
}

/** Phone-shaped mobile crop — real tall capture when present, rendered mock otherwise. */
export function PhoneFrame({
  slug,
  tall,
  className,
}: {
  slug: string;
  tall?: Project["tall"];
  className?: string;
}) {
  const key = previewSlugFor(slug);
  const p = projectPalettes[key];
  const c = projectContent[key];
  const hasImage = Boolean(tall?.url);

  if (hasImage && tall) {
    return (
      <div
        className={cn(
          "relative mx-auto w-full max-w-[248px] overflow-hidden rounded-[2rem] border-[6px] border-ink-2 bg-ink shadow-frame",
          className,
        )}
      >
        <div className="relative aspect-[9/19] overflow-hidden rounded-[1.45rem] bg-sand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tall.url} alt={tall.alt} className="absolute inset-0 h-full w-full object-cover object-top" />
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${c.brand} mobile view`}
      className={cn(
        "relative mx-auto w-full max-w-[236px] rounded-[2rem] border border-line-l bg-ink-2 p-[7px] shadow-frame",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex aspect-[9/18.5] flex-col gap-[8%] overflow-hidden rounded-[1.55rem] p-[9%]",
          p.page,
        )}
      >
        <span aria-hidden className="absolute left-1/2 top-[2.5%] h-[5px] w-[26%] -translate-x-1/2 rounded-full bg-current opacity-25" />
        <div className="flex items-center justify-between pt-[6%] font-mono text-[7px] font-medium uppercase tracking-[0.12em]">
          <span className="font-display text-[15px] normal-case tracking-[0.01em]">{c.brand}</span>
          <span className="flex flex-col gap-[3px]">
            <span className="block h-[1.5px] w-[14px] bg-current" />
            <span className="block h-[1.5px] w-[14px] bg-current" />
          </span>
        </div>

        <div className="flex flex-1 flex-col items-start justify-center gap-[0.7em]">
          <p className="font-display text-[19px] uppercase leading-[0.9] tracking-[-0.005em]">
            {c.heading.split(c.accentPhrase)[0]}
            <span className={p.accent}>{c.accentPhrase}</span>
          </p>
          <p className={cn("text-[9px] leading-[1.45]", p.soft)}>{c.body}</p>
          <span
            className={cn(
              "inline-flex rounded-full px-[1em] py-[0.6em] text-[7px] font-bold uppercase tracking-[0.08em]",
              p.cta,
            )}
          >
            {c.cta}
          </span>
        </div>

        <div className={cn("h-[30%] w-full shrink-0 rounded-[8px] border", p.art, p.tile)} />
      </div>
    </div>
  );
}

/** Detail-crop labels per palette (first one is the project's own). */
const detailLabels: Record<PreviewSlug, string[]> = {
  lovenvows: ["Invites · Wedsites", "Asoebi payments", "Guest management · QR", "Wall of Love · Vendors"],
  "lamide-johnson": ["Work · Ventures", "Writing · Books", "About · Contact", "Personal brand"],
  "nf-aware-nigeria": ["Facts first", "Real voices", "Medical insights", "Get involved"],
  "aquatec": ["Order water", "Subscriptions", "Why Aquatec", "Company · FAQs"],
  "n-tier": ["Work areas", "Insights library", "Practice · CareInformatics", "About · Contact"],
  "raum": ["Verified shortlets", "Host · Property management", "Invest · Co-hosting", "Eco-smart stays"],
};

/** Pick a detail label for a project + index. */
export function detailLabelFor(slug: string, i: number) {
  const labels = detailLabels[previewSlugFor(slug)];
  return labels[i % labels.length]!;
}

/** Art-directed detail crop — a palette-led tile standing in for a screenshot. */
export function DetailTile({
  slug,
  label,
  index,
  className,
}: {
  slug: string;
  label: string;
  index?: string;
  className?: string;
}) {
  const key = previewSlugFor(slug);
  const p = projectPalettes[key];
  const c = projectContent[key];

  return (
    <div
      aria-hidden
      className={cn(
        "relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[12px] border border-black/[0.07] p-[clamp(14px,1.6vw,22px)]",
        p.art,
        className,
      )}
    >
      <span
        className={cn(
          "pointer-events-none absolute -right-[4%] top-[6%] select-none font-display text-[clamp(64px,7vw,120px)] uppercase leading-none opacity-15",
          p.accent,
        )}
      >
        {c.brand.slice(0, 2)}
      </span>
      <span className={cn("font-mono text-[10px] font-medium uppercase tracking-[0.12em]", p.soft)}>
        {index ? `${index} / ` : ""}
        {c.brand}
      </span>
      <span
        className={cn(
          "relative w-fit max-w-full rounded-full px-[14px] py-[7px] font-body text-[11px] font-extrabold uppercase leading-none tracking-[0.08em]",
          p.cta,
        )}
      >
        {label}
      </span>
    </div>
  );
}
