import { useRef } from "react";
import useSeo from "@/hooks/useSeo";
import { getPersonSchema, getWebsiteSchema } from "@/lib/seo";
import { EnterWorld, MyJourney, TechnologyUniverse, BuildProcess } from "@/components/home/stack-journey/DigitalScenes";
import ScrollProgress from "@/components/home/stack-journey/ScrollProgress";
import SurfaceHero from "@/components/home/stack-journey/SurfaceHero";
import ProjectsStrip from "@/components/home/stack-journey/ProjectsStrip";
import Discovery from "@/components/home/stack-journey/Discovery";
import Contact from "@/components/home/stack-journey/Contact";
import useJourneyMotion from "@/components/home/stack-journey/useJourneyMotion";
export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  useJourneyMotion(root);
  useSeo({ title: "Johnson T | Full-Stack Software Engineer", description: "Johnson T is a Full-Stack Software Engineer specializing in React, TypeScript, Python, and modern web applications. Explore projects, skills, and background.", keywords: "Johnson T portfolio, full stack software engineer, React developer, Python developer, Chennai software developer", ogUrl: "https://colorful-journey-collection.lovable.app/", structuredData: { "@context": "https://schema.org", "@graph": [getPersonSchema(), getWebsiteSchema()] }, breadcrumbs: [{ name: "Home", url: "/" }] });
  return <div ref={root} className="stack-journey"><ScrollProgress /><SurfaceHero /><EnterWorld /><MyJourney /><TechnologyUniverse /><ProjectsStrip /><BuildProcess /><Discovery /><Contact /></div>;
}
