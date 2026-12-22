import type { Project } from "@/lib/content/types";

/**
 * Trust strip — client wordmarks at launch: Lovenvows · Lamide Johnson ·
 * NF Aware Nigeria (foundation §6.2 #2). Text wordmarks until logo files are supplied.
 */
export function TrustStrip({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section aria-label="Trusted by" className="border-b border-line bg-bone text-ink">
      <div className="flex flex-col gap-5 px-pad py-7 sm:flex-row sm:items-center sm:gap-10 sm:py-6">
        <p className="eyebrow shrink-0 text-smoke">Trusted by</p>
        <ul className="flex flex-1 flex-wrap items-center justify-between gap-x-8 gap-y-3 sm:justify-around">
          {projects.slice(0, 6).map((project, i) => (
            <li key={project._id}>
              <span
                className={`inline-block text-[clamp(20px,2.2vw,28px)] leading-none text-ink/60 transition-opacity duration-300 hover:text-ink hover:opacity-100 ${
                  i === 1
                    ? "font-body text-[0.82em] font-extrabold uppercase tracking-[0.06em]"
                    : i === 2
                      ? "font-cond font-extrabold italic"
                      : "font-body font-semibold tracking-[-0.02em]"
                }`}
              >
                {project.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
