"use client";

import { startTransition, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { chipClasses, LiveDot } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/Eyebrow";
import { IndexTable } from "@/components/work/IndexTable";
import type { Project, ProjectFilter } from "@/lib/content/types";
import { PROJECT_FILTERS } from "@/lib/content/types";

const EXTRA_LABELS: Record<string, string> = {
  websites: "Websites",
  stores: "Stores",
  redesigns: "Redesigns",
  seo: "SEO",
  content: "Content",
};

interface FilterOption {
  value: ProjectFilter | "all";
  label: string;
}

export function WorkExplorer({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const requested = searchParams.get("type");

  // Base launch filters + any additional categories that exist in the data.
  const filters = useMemo<FilterOption[]>(() => {
    const base: FilterOption[] = PROJECT_FILTERS.map((f) => ({ ...f }));
    const known = new Set(base.map((f) => f.value));
    for (const project of projects) {
      if (!known.has(project.filter)) {
        known.add(project.filter);
        base.push({ value: project.filter, label: EXTRA_LABELS[project.filter] ?? project.filter });
      }
    }
    return base;
  }, [projects]);

  const active: FilterOption =
    filters.find((f) => f.value === requested) ?? filters[0];

  const visible = useMemo(
    () => (active.value === "all" ? projects : projects.filter((p) => p.filter === active.value)),
    [projects, active.value],
  );

  const select = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") params.delete("type");
    else params.set("type", value);
    const query = params.toString();
    startTransition(() => {
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  };

  return (
    <>
      {/* Page head */}
      <section className="on-dark relative overflow-hidden bg-ink px-pad pb-[clamp(40px,5vw,72px)] pt-[calc(var(--nav-h)+clamp(36px,5vw,72px))] text-chalk">
        <div
          aria-hidden
          className="gridlines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        />
        <div className="relative">
          <SectionHead
            label="The index"
            meta={
              <>
                <LiveDot>{projects.length} live builds</LiveDot>
                <span className="hidden sm:inline">Updated 2026</span>
              </>
            }
          />
          <h1 className="mt-7 font-display text-[clamp(64px,13.5vw,268px)] uppercase leading-[0.82] tracking-[-0.005em] text-chalk">
            The Index
          </h1>
          <div className="mt-8 grid gap-x-12 gap-y-4 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-[52ch] text-lead text-chalk/85">
              Every site in this index is live and owned by the client we built it for. Open any
              row for the build log — and the live site is one click away once you&rsquo;re in.
            </p>
            <p className="eyebrow text-ash">
              Platforms · Websites · Stores · Personal brands · Nonprofits
            </p>
          </div>
        </div>
      </section>

      {/* List + filters */}
      <section className="bg-bone px-pad py-[clamp(40px,5vw,80px)] text-ink">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter builds by type">
          {filters.map((filter) => {
            const count =
              filter.value === "all"
                ? projects.length
                : projects.filter((p) => p.filter === filter.value).length;
            const isActive = filter.value === active.value;
            if (filter.value !== "all" && count === 0) return null;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => select(filter.value)}
                className={chipClasses({
                  tone: isActive ? "active" : "default",
                  className: "cursor-pointer hover:border-ink",
                })}
              >
                {filter.label}
                <sup className="font-mono text-[9px] font-medium opacity-60">{count}</sup>
              </button>
            );
          })}
          <span className="eyebrow ml-auto hidden text-smoke sm:inline" aria-live="polite">
            Showing {visible.length} of {projects.length}
          </span>
        </div>

        <div className="mt-6">
          <IndexTable projects={visible} />
        </div>

        {visible.length === 0 ? (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => select("all")}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-indigo underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        ) : null}
      </section>
    </>
  );
}
