import type { Metadata } from "next";
import { Suspense } from "react";

import { WorkExplorer } from "@/components/work/WorkExplorer";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "The index",
  description:
    "Every build in The WU Studios index is a live site — platforms, websites, stores, personal brands and nonprofits we designed, built and launched. Open them, click around, see the work running.",
  alternates: { canonical: "/work" },
};

// Reading ?type= is a runtime API — the interactive explorer sits behind Suspense
// so the rest of the page prerenders (Cache Components).
export default function WorkPage() {
  return (
    <Suspense fallback={<WorkFallback />}>
      <WorkContent />
    </Suspense>
  );
}

async function WorkContent() {
  const projects = await getProjects();
  return <WorkExplorer projects={projects} />;
}

function WorkFallback() {
  return (
    <section className="on-dark min-h-[70svh] bg-ink px-pad pb-16 pt-[calc(var(--nav-h)+48px)] text-chalk">
      <p className="eyebrow text-ash">The index</p>
      <p className="mt-6 font-display text-[clamp(64px,13.5vw,268px)] uppercase leading-[0.82] text-chalk">
        The Index
      </p>
    </section>
  );
}
