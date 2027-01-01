import { Belief } from "@/components/home/Belief";
import { Hero } from "@/components/home/Hero";
import { SelectedBuilds } from "@/components/home/SelectedBuilds";
import { TheFix } from "@/components/home/TheFix";
import { TheRoute } from "@/components/home/TheRoute";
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
      <SelectedBuilds projects={projects} />
      <TheFix project={flagship} />
      <TheRoute />
      <Belief />
    </>
  );
}
