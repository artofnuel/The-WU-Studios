import Link from "next/link";

import { Chip } from "@/components/ui/Chip";
import type { Project } from "@/lib/content/types";
import { cn } from "@/lib/utils";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * The index table (foundation §6.2 #5). Desktop: No. · Client · Build · Type ·
 * Result · →. Hover sweeps the row indigo and flips text to chalk.
 * Rows open the case study (build log); the live site is one click away there.
 */
export function IndexTable({
  projects,
  tone = "light",
}: {
  projects: Project[];
  tone?: "light";
}) {
  void tone;

  if (projects.length === 0) {
    return (
      <p className="border-y border-line py-10 font-mono text-[11px] uppercase tracking-[0.12em] text-smoke">
        No builds in this view yet.
      </p>
    );
  }

  return (
    <ol className="border-t border-line">
      {/* header row (desktop) */}
      <li
        aria-hidden
        className="hidden grid-cols-[52px_1.05fr_2fr_0.8fr_auto_40px] items-center gap-4 border-b border-line py-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-smoke md:grid"
      >
        <span>No.</span>
        <span>Client</span>
        <span>Build</span>
        <span>Type</span>
        <span>Result</span>
        <span />
      </li>

      {projects.map((project, i) => {
        const metric = project.metrics[0]
          ? `${project.metrics[0].value} ${project.metrics[0].label}`
          : null;

        return (
          <li key={project._id} className="relative border-b border-line">
            <Link
              href={`/work/${project.slug}`}
              aria-label={`${project.title} — ${project.type}. Read the build log`}
              className="group relative block px-2 py-5 no-underline transition-colors duration-300 ease-brand-out before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-indigo before:transition-transform before:duration-400 before:ease-brand-out hover:before:scale-y-100 focus-visible:before:scale-y-100 md:px-4"
            >
              <span className="relative z-10 grid grid-cols-[36px_1fr_auto] items-start gap-x-3 gap-y-2 transition-colors duration-300 group-hover:text-chalk group-focus-visible:text-chalk md:grid-cols-[52px_1.05fr_2fr_0.8fr_auto_40px] md:items-center md:gap-4">
                <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-smoke transition-colors duration-300 group-hover:text-lime">
                  {pad(i + 1)}
                </span>

                <span className="font-display text-client uppercase leading-[0.92] text-ink transition-colors duration-300 group-hover:text-chalk">
                  {project.client}
                </span>

                <span className="col-span-3 md:col-span-1">
                  <span className="block font-body text-[15px] font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-chalk">
                    {project.tagline}
                  </span>
                  <span className="mt-1 line-clamp-2 block max-w-[62ch] text-[13px] leading-[1.5] text-smoke transition-colors duration-300 group-hover:text-chalk/75">
                    {project.summary}
                  </span>
                </span>

                <span className="col-start-2 md:col-start-auto">
                  <Chip className="h-7 px-3 text-[10px] transition-colors duration-300 group-hover:border-chalk/40 group-hover:bg-transparent group-hover:text-chalk">
                    {project.type}
                  </Chip>
                </span>

                <span className="col-start-3 row-start-3 self-center md:col-start-auto md:row-start-auto">
                  {metric ? (
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink transition-colors duration-300 group-hover:text-lime">
                      {metric}
                    </span>
                  ) : (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink transition-colors duration-300 group-hover:text-lime",
                      )}
                    >
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
                      Live
                    </span>
                  )}
                </span>

                <span
                  aria-hidden
                  className="hidden justify-self-end font-display text-[22px] leading-none text-ink transition-transform duration-350 ease-brand-out group-hover:-rotate-45 group-hover:text-lime md:block"
                >
                  →
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
