import moneyCapture from '@/assets/money-pechu-live.asset.json';
import aionionCapture from '@/assets/aionion-capital-live.asset.json';
import { Code2, Globe2, Layers3 } from "lucide-react";
export const techCategories = [
  {
    category: "Frontend Core",
    icon: Code2,
    skills: ["React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "HTML5/CSS3"],
  },
  {
    category: "Web & Backend",
    icon: Globe2,
    skills: ["WordPress", "Python", "REST APIs", "Node.js Basics", "JSON Data", "Netlify Deployment"],
  },
  {
    category: "Architecture & Tools",
    icon: Layers3,
    skills: ["Responsive Systems", "State Management", "Git & GitHub", "Vite", "UI Components", "Web Performance"],
  },
];

export const featuredProjects = [
  {
    id: "moneypechu-events",
    title: "Money Pechu Events",
    category: "Live Client Platform",
    description:
      "Modern event management and registration web platform built for Money Pechu Events, featuring interactive event schedules, registration flows, and mobile UX.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Event UX", "Live Site"],
    liveUrl: "https://aionion-event-helper.lovable.app/",
    githubUrl: "https://github.com/Johnrebu/event-companion",
    highlights: ["Event registration flows", "Interactive agenda", "Mobile-optimized UX"],
  },
  {
    id: "rebekha-caterers",
    title: "Rebekha Caterers",
    category: "Commercial Business Site",
    description:
      "Full catering business web portal featuring service menu showcases, event package booking, interactive galleries, and instant client query workflows.",
    tags: ["Full-Stack", "React", "Custom UI", "Catering UX", "Live Site"],
    liveUrl: "https://rebekha-catering-website.vercel.app/",
    githubUrl: "https://github.com/Johnrebu/rebekha-catering-website",
    highlights: ["Interactive menu showcase", "Event query booking", "Responsive mobile UX"],
  },
  {
    id: "tiffin-coffee-crm",
    title: "Tiffin Coffee Range CRM",
    category: "Enterprise Full-Stack CRM",
    description:
      "Custom enterprise CRM & administrative management portal built for Tiffin Coffee Range, handling customer relationship tracking, order workflows, and analytics.",
    tags: ["Full-Stack", "Python", "React", "Enterprise Dashboard", "Live Site"],
    liveUrl: "https://crm.tiffincoffeerange.com/",
    githubUrl: "https://github.com/Johnrebu/lead-hub",
    highlights: ["Customer management", "Order pipelines", "Administrative analytics"],
  },
  {
    id: "dalphina-academy",
    title: "Dalphina Academy",
    category: "Education & Learning Portal",
    description:
      "Educational academy web portal featuring course curriculums, interactive inquiry channels, student enrollment pathways, and clean mobile UX.",
    tags: ["React", "TypeScript", "Education UX", "Tailwind CSS", "Live Site"],
    liveUrl: "https://dalphinaacademy.netlify.app/",
    githubUrl: "https://github.com/Johnrebu/iragu-foundation-support",
    highlights: ["Course curriculum view", "Student inquiry form", "Responsive layout"],
  },
  {
    id: "tiffin-coffee-official",
    title: "Tiffin Coffee Range",
    category: "Commercial Brand Site",
    description:
      "Official commercial website for Tiffin Coffee Range brand showcasing food & beverage offerings, outlet locations, dynamic menus, and brand experience.",
    tags: ["Full-Stack", "Commercial Web", "Responsive Design", "Live Site"],
    liveUrl: "https://tiffincoffeerange.com/",
    githubUrl: "https://github.com/Johnrebu/TiffinCoffeeRange",
    highlights: ["Brand menu showcase", "Outlet locator", "Cross-device responsiveness"],
  },
];


export const journey = {
  name: "Johnson T", role: "Full-Stack Software Engineer",
  tagline: "I build everything you see, and everything you don't.",
  location: "Chennai, Tamil Nadu, India",
  email: "mailto:johnchemist91@gmail.com",
  linkedin: "https://www.linkedin.com/in/johnsonelon/",
  github: "https://github.com/Johnrebu",
  whatsapp: "https://wa.me/918754774022",
  video: "/videos/johnson-ai-presentation.mp4",
  stats: [{ value: 10, suffix: "+", label: "Builds" }, { value: 9, suffix: "+", label: "Years as an educator" }, { value: 2024, suffix: "", label: "Full-stack transition" }],
  layers: [{ id: "surface", label: "Surface" }, { id: "interface", label: "Interface" }, { id: "logic", label: "Logic" }, { id: "data", label: "Data" }, { id: "work", label: "Work" }, { id: "contact", label: "Contact" }],
  apiNodes: ["React client", "REST API", "Python", "Django", "Node.js", "SQL"],
  story: [{ title: "Educator Background", text: "9+ years of science teaching shaped clear communication, empathetic problem solving, and structured thinking." }, { title: "Full-Stack Transition", text: "Completed intensive full-stack Python training in 2024. A new discipline, the same curiosity." }, { title: "Full-Stack Delivery", text: "Building modern React and Python applications, from the first interaction to the systems behind it." }],
  discovery: [{ title: "My story", category: "Story", to: "/about", detail: "From science classrooms to software." }, { title: "Biography", category: "Story", to: "/bio", detail: "The people, places and ideas behind the work." }, { title: "Project collection", category: "Projects & CRM", to: "/projects", detail: "Client platforms, experiments and live builds." }, { title: "AI video gallery", category: "AI Videos & Channels", to: "/ai-videos", detail: "Generative storytelling and creative automation." }, { title: "Wikipedia-style profile", category: "Wiki & Resume", to: "/wikipedia", detail: "An encyclopedic view of my journey." }, { title: "Professional resume", category: "Wiki & Resume", to: "/resume", detail: "Experience, qualifications and PDF download." }, { title: "Chennai services", category: "Services", to: "/chennai-services", detail: "Local React and full-stack development." }, { title: "Services & packages", category: "Services", to: "/services", detail: "Web, mobile and custom engagements." }],
};

export const digitalJourney = {
  hero: { wordmark: 'JOHNSON.', headline: ['BUILDING BEYOND', 'THE ORDINARY.'], role: 'Full-Stack Developer | Creative Technologist | Digital Problem Solver', description: 'I build digital experiences that turn ideas into meaningful solutions through technology, creativity and innovation.' },
  chapters: [
    { title: 'The Science Chapter', label: 'FOUNDATIONS', text: 'Nine years teaching Chemistry and Science. A classroom taught me how to solve problems, communicate clearly, and make complex ideas feel simple.' },
    { title: 'Discovering Technology', label: 'A NEW DIRECTION', text: 'Curiosity became a career change. I transitioned into software development and studied Python Full Stack Development.' },
    { title: 'Becoming a Builder', label: 'FROM IDEAS TO SYSTEMS', text: 'Frontend, backend, APIs and databases. I began connecting the pieces to create complete, meaningful web experiences.' },
    { title: 'Creative Technology', label: 'BEYOND THE CODE', text: 'Today, the exploration continues through AI tools, automation, video production and interactive digital experiences.' },
  ],
  interests: ['Engineering & Development', 'Systems & Integrations', 'AI & Creative Technology'],
  technologies: [
    { name: 'Frontend', label: 'THE EXPERIENCE', tools: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'], description: 'Interfaces that translate an idea into something people can see, use and enjoy.' },
    { name: 'Backend', label: 'THE ENGINE', tools: ['Node.js', 'Python', 'Django', 'FastAPI'], description: 'The application logic and APIs that connect the visible experience to the systems behind it.' },
    { name: 'Database', label: 'THE FOUNDATION', tools: ['SQL', 'Lovable Cloud', 'Prisma'], description: 'Structured information, connected data and a dependable foundation for an application.' },
    { name: 'Creative Technology', label: 'THE POSSIBILITIES', tools: ['AI', 'Automation', 'Video Production', 'API Integration'], description: 'Exploring new ways to tell stories, connect tools and turn repetitive work into useful workflows.' },
  ],
  process: [
    { title: 'Idea', text: 'Understanding the problem.' },
    { title: 'Design', text: 'Planning the digital experience.' },
    { title: 'Build', text: 'Developing frontend and backend.' },
    { title: 'Integrate', text: 'Connecting APIs and databases.' },
    { title: 'Launch', text: 'Deploying and optimizing the final experience.' },
  ],
  creative: ['AI-powered content creation', 'AI video production', 'Workflow automation', 'Software & API integrations', 'Digital experiences', 'Creative technology'],
  sections: [{ id: 'surface', label: 'Home' }, { id: 'world', label: 'World' }, { id: 'my-journey', label: 'Journey' }, { id: 'technologies', label: 'Technologies' }, { id: 'work', label: 'Projects' }, { id: 'process', label: 'Process' }, { id: 'beyond', label: 'Beyond' }, { id: 'contact', label: 'Contact' }],
};

export const cinematicProjects = [
  { ...featuredProjects[0], image: moneyCapture.url, imageAlt: 'Actual Money Pechu Events website — Corona Creative Solutions homepage', contribution: 'Event schedules, registration flows and mobile interface.', placeholder: '' },
  { ...featuredProjects[4], image: '', imageAlt: '', contribution: 'Brand website, menus and outlet discovery experience.', placeholder: 'Actual website screenshot to be supplied' },
  { id: 'aionion-capital', title: 'Aionion Capital', category: 'Corporate financial services', description: 'Corporate financial-services website and digital experience.', tags: ['Corporate Website', 'Digital Experience'], liveUrl: 'https://www.aionioncapital.com/', githubUrl: '', image: aionionCapture.url, imageAlt: 'Actual Aionion Capital website showing its investment platform and financial services', contribution: '', placeholder: '' },
];
