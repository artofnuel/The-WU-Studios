import { cn } from "@/lib/utils";

/**
 * Art-directed stand-in for a live site while real 2× captures are pending
 * (foundation §8.4). Swap for <Frame image={project.cover}> once the
 * Playwright capture script has filled /public/img/work/<slug>/.
 *
 * Purely decorative — the surrounding Frame carries the accessible label.
 */
/** Palette + content per supplied work — reused by phone/art mocks around the site. */
export const projectPalettes = {
  "lovenvows": {
    page: "bg-[#F6EBE3] text-[#2A1B1F]",
    accent: "text-[#9A3B57]",
    soft: "text-[#2A1B1F]/65",
    cta: "bg-[#9A3B57] text-[#F6EBE3]",
    tile: "bg-[#9A3B57]/10 border-[#9A3B57]/15",
    art: "bg-[radial-gradient(circle_at_30%_30%,#E9C7B8_0%,transparent_60%),radial-gradient(circle_at_75%_70%,#9A3B57_0%,transparent_55%)] bg-[#DDB7A6]",
  },
  "lamide-johnson": {
    page: "bg-[#121317] text-[#F4F1EA]",
    accent: "text-[#C8F24E]",
    soft: "text-[#F4F1EA]/60",
    cta: "bg-[#F4F1EA] text-[#121317]",
    tile: "bg-[#F4F1EA]/10 border-[#F4F1EA]/15",
    art: "bg-[radial-gradient(circle_at_65%_35%,#C8F24E_0%,transparent_45%),radial-gradient(circle_at_30%_75%,#3B3BF5_0%,transparent_60%)] bg-[#1C1E25]",
  },
  "nf-aware-nigeria": {
    page: "bg-[#EAF3F1] text-[#0D3B36]",
    accent: "text-[#0E7A6B]",
    soft: "text-[#0D3B36]/65",
    cta: "bg-[#0E7A6B] text-[#EAF3F1]",
    tile: "bg-[#0E7A6B]/10 border-[#0E7A6B]/20",
    art: "bg-[radial-gradient(circle_at_35%_40%,#8ED8CC_0%,transparent_55%),radial-gradient(circle_at_70%_75%,#0E7A6B_0%,transparent_60%)] bg-[#BCE3DC]",
  },
} as const;

export const projectContent = {
  "lovenvows": {
    brand: "Lovenvows",
    nav: ["Vendors", "About", "Blog"],
    heading: "The Digital Home for Modern African Weddings.",
    accentPhrase: "Modern African Weddings.",
    body: "One platform. Every wedding detail — invites, asoebi, guests, gifts and memories.",
    cta: "Get started — free",
  },
  "lamide-johnson": {
    brand: "Lamide Johnson",
    nav: ["Work", "Writing", "Books"],
    heading: "Helping founders build, ventures scale, and ecosystems grow.",
    accentPhrase: "ecosystems grow.",
    body: "Co-Founder · Startup Ecosystem Builder · Venture Partner · Mentor.",
    cta: "Get in touch",
  },
  "nf-aware-nigeria": {
    brand: "NF Aware",
    nav: ["About NF", "Stories", "Get involved"],
    heading: "Understanding NF Together.",
    accentPhrase: "Together.",
    body: "Know the facts, hear real voices, learn from medical insights — and take action.",
    cta: "Learn the facts",
  },
} as const;

export type PreviewSlug = keyof typeof projectPalettes;

export function PreviewMock({ slug, className }: { slug: PreviewSlug; className?: string }) {
  const p = projectPalettes[slug];
  const c = projectContent[slug];
  const [before, after] = splitAtAccent(c.heading, c.accentPhrase);

  return (
    <div aria-hidden className={cn("absolute inset-0 flex flex-col gap-[3.5%] p-[4.5%] select-none", p.page, className)}>
      {/* site nav */}
      <div className="flex items-center justify-between font-mono text-[clamp(6px,0.85vw,10px)] font-medium uppercase tracking-[0.12em]">
        <span className="font-display text-[clamp(12px,1.7vw,20px)] normal-case tracking-[0.01em]">{c.brand}</span>
        <span className={cn("hidden gap-[1.2em] sm:flex", p.soft)}>
          {c.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </div>

      {/* hero */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.35fr_0.65fr] items-center gap-[4%]">
        <div className="flex flex-col items-start gap-[0.75em]">
          <div className="font-display text-[clamp(17px,3.1vw,54px)] uppercase leading-[0.9] tracking-[-0.005em]">
            {before}
            <span className={p.accent}>{after}</span>
          </div>
          <p className={cn("max-w-[34ch] text-[clamp(7px,1vw,14px)] leading-[1.45]", p.soft)}>{c.body}</p>
          <span className={cn("inline-flex rounded-full px-[1.2em] py-[0.65em] text-[clamp(6px,0.85vw,11px)] font-bold uppercase tracking-[0.08em]", p.cta)}>
            {c.cta}
          </span>
        </div>
        <div className={cn("aspect-[3/4] w-full rounded-[10px] border", p.art, p.tile)} />
      </div>

      {/* tiles */}
      <div className="grid grid-cols-3 gap-[3%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn("flex aspect-[16/6] flex-col justify-end gap-1 rounded-[6px] border p-[4%]", p.tile)}>
            <span className="block h-[3px] w-[45%] rounded-full bg-current opacity-50" />
            <span className="block h-[3px] w-[70%] rounded-full bg-current opacity-25" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Split heading at the start of the accent phrase. */
function splitAtAccent(heading: string, accent: string): [string, string] {
  const i = heading.indexOf(accent);
  if (i === -1) return [heading, ""];
  return [heading.slice(0, i), heading.slice(i)];
}
