import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { chipClasses } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import { IndexTable } from "@/components/work/IndexTable";
import type { Project } from "@/lib/content/types";
import { PROJECT_FILTERS } from "@/lib/content/types";

/**
 * The index (foundation §6.2 #5) — real builds, real links. Filter chips link
 * to /work?type=… so the filtered view is shareable.
 */
export function HomeIndex({ projects }: { projects: Project[] }) {
  return (
    <section id="index" className="bg-bone px-pad py-section text-ink">
      <SectionHead
        tone="on-light"
        label="The index"
        meta={
          <>
            <span>{projects.length} builds</span>
            <span className="hidden sm:inline">Launched &amp; live</span>
          </>
        }
      />

      <div className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-[1.25fr_1fr] md:items-end">
        <h2 className="font-display text-section uppercase text-ink">The Index</h2>
        <p className="max-w-[44ch] text-lead text-smoke md:justify-self-end md:pb-2">
          Every build here is a live site you can open right now. No mockups, no moodboards — just
          the work, running.
        </p>
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-2" aria-label="Filter the index">
        {PROJECT_FILTERS.map((filter, i) => {
          const count =
            filter.value === "all"
              ? projects.length
              : projects.filter((p) => p.filter === filter.value).length;
          if (i > 0 && count === 0) return null;
          return (
            <Link
              key={filter.value}
              href={filter.value === "all" ? "/work" : `/work?type=${filter.value}`}
              className={chipClasses({ tone: i === 0 ? "active" : "default" })}
            >
              {filter.label}
              <sup className="font-mono text-[9px] font-medium opacity-60">{count}</sup>
            </Link>
          );
        })}
        <span className="eyebrow ml-auto hidden text-smoke sm:inline">
          Open a row for the build log
        </span>
      </div>

      <div className="mt-6">
        <IndexTable projects={projects} />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="eyebrow text-smoke">Real sites · Real links · Nothing mocked</p>
        <Button href="/work" variant="ink">
          See the full index <span aria-hidden>→</span>
        </Button>
      </div>
    </section>
  );
}
