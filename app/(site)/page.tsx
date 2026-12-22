import { Belief } from "@/components/home/Belief";
import { Company } from "@/components/home/Company";
import { Hero } from "@/components/home/Hero";
import { HomeIndex } from "@/components/home/HomeIndex";
import { ProcessBand } from "@/components/home/ProcessBand";
import { SelectedBuilds } from "@/components/home/SelectedBuilds";
import { TheFix } from "@/components/home/TheFix";
import { TheRoute } from "@/components/home/TheRoute";
import { TheWall } from "@/components/home/TheWall";
import { JsonLd, websiteSchema } from "@/components/seo/JsonLd";
import { TrustStrip } from "@/components/home/TrustStrip";
import { getFeaturedProjects, getProjects, getSiteSettings } from "@/lib/content";

export default async function HomePage() {
  const [featured, projects, settings] = await Promise.all([
    getFeaturedProjects(),
    getProjects(),
    getSiteSettings(),
  ]);
  const flagship = featured[0] ?? projects[0] ?? null;

  return (
    <>
      <JsonLd data={websiteSchema()} />
      <Hero project={flagship} timeZone={settings.timeZone} />
      <TrustStrip projects={projects} />
      <HomeIndex projects={projects} />
      <Belief project={flagship} />
      <SelectedBuilds projects={projects} />
      <TheFix project={flagship} />
      <TheRoute />
      <ProcessBand />
      <Company projects={projects} />
      <TheWall projects={projects} />
    </>
  );
}
