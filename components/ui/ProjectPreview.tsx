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
  "aquatec": {
    page: "bg-[#FFFFFF] text-[#232323]",
    accent: "text-[#3871C1]",
    soft: "text-[#667185]",
    cta: "bg-[#3871C1] text-[#FFFFFF]",
    tile: "bg-[#3871C1]/[0.06] border-[#3871C1]/15",
    art: "bg-[radial-gradient(circle_at_35%_35%,#7FA9E3_0%,transparent_55%),radial-gradient(circle_at_72%_70%,#BFD8F7_0%,transparent_55%)] bg-[#EEF3F9]",
  },
  "n-tier": {
    page: "bg-[#FFFFFF] text-[#1A1A1A]",
    accent: "text-[#A11D0F]",
    soft: "text-[#1A1A1A]/60",
    cta: "bg-[#A11D0F] text-[#FFFFFF]",
    tile: "bg-[#A11D0F]/[0.06] border-[#A11D0F]/15",
    art: "bg-[radial-gradient(circle_at_35%_35%,#A11D0F_0%,transparent_50%),radial-gradient(circle_at_70%_70%,#E7C6C0_0%,transparent_55%)] bg-[#F5EFEC]",
  },
  "raum": {
    page: "bg-[#151419] text-[#FFFFFF]",
    accent: "text-[#5B72FF]",
    soft: "text-[#FFFFFF]/65",
    cta: "bg-[#2B46FF] text-[#FFFFFF]",
    tile: "bg-white/[0.06] border-white/10",
    art: "bg-[radial-gradient(circle_at_30%_30%,#2B46FF_0%,transparent_55%),radial-gradient(circle_at_72%_68%,#8A7A6A_0%,transparent_55%)] bg-[#23222B]",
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
  "aquatec": {
    brand: "Aquatec",
    nav: ["Features", "Company", "Blog"],
    heading: "Stay Hydrated, Anytime, Anywhere.",
    accentPhrase: "Anytime, Anywhere.",
    body: "Order top water brands and get them delivered to your door — one-time or on subscription.",
    cta: "Download the app",
  },
  "n-tier": {
    brand: "n-Tier",
    nav: ["Work Areas", "Insights", "About Us"],
    heading: "Where Research Meets Practice.",
    accentPhrase: "Research Meets Practice.",
    body: "Evidence-based insights for business, health and technology.",
    cta: "Explore our work",
  },
  "raum": {
    brand: "Raum",
    nav: ["Listings", "Host", "Invest"],
    heading: "Find your dream stay. Fast, easy and trusted.",
    accentPhrase: "Fast, easy and trusted.",
    body: "Verified shortlets across Nigeria — and tools for hosts and investors.",
    cta: "Find a stay",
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
