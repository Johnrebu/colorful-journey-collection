import { useRef } from 'react';
import useSeo from '@/hooks/useSeo';
import { getPersonSchema, getWebsiteSchema } from '@/lib/seo';
import { cinematic } from '@/data/stackJourneyData';
import CinematicHeader from '@/components/home/stack-journey/CinematicHeader';
import { CinematicHero, ProfessionalJourney, AboutScene, TechnologyScene, FeaturedWork, BuildProcess, ExperienceScene, BeyondScene, CinematicContact } from '@/components/home/stack-journey/CinematicScenes';
import useCinematicMotion from '@/components/home/stack-journey/useCinematicMotion';
export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  useCinematicMotion(root);
  useSeo({ title: `${cinematic.name} | Full Stack Developer & Creative Technologist`, description: cinematic.description, ogUrl: cinematic.url, structuredData: { '@context': 'https://schema.org', '@graph': [{ ...getPersonSchema(), name: cinematic.name, url: cinematic.url, jobTitle: 'Full Stack Developer & Creative Technologist' }, { ...getWebsiteSchema(), url: cinematic.url }] }, breadcrumbs: [{ name: 'Home', url: '/' }] });
  return <div ref={root} className="cinematic-portfolio"><a href="#journey" className="cine-skip">Skip to the journey</a><CinematicHeader/><CinematicHero/><ProfessionalJourney/><AboutScene/><TechnologyScene/><FeaturedWork/><BuildProcess/><ExperienceScene/><BeyondScene/><CinematicContact/></div>;
}
