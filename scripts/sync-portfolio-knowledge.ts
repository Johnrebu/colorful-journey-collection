import { cinematic, featuredProjects, journey } from '../src/data/stackJourneyData';
import { portfolioData } from '../src/lib/chat/knowledge';
// Only public portfolio facts. Do not include the old aspirational KPI "pillars".
const { pillars: _pillars, ...experience } = portfolioData.experience;
const content = {
  profile: { ...portfolioData.profile, name: cinematic.name, role: cinematic.role },
  experience, education: portfolioData.education,
  story: cinematic.chapters, roles: cinematic.experience,
  skills: cinematic.technologies,
  projects: [...cinematic.projects.map(({image: _image, ...p}) => p), ...featuredProjects, ...portfolioData.projects],
  contact: { email: journey.email, github: journey.github, linkedin: journey.linkedin, whatsapp: journey.whatsapp },
};
await Bun.write('supabase/functions/portfolio-chat/portfolio-content.ts',
  '// Generated from public portfolio content. Refresh with bun run sync:portfolio.\nexport const portfolioContent = ' + JSON.stringify(content, null, 2) + ' as const;\n');
