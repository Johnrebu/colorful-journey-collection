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

export const cinematic = {
  name: 'Johnson T',
  role: 'Full Stack Developer · Creative Technologist',
  url: 'https://colorful-journey-collection.lovable.app/',
  description: 'Explore the portfolio of Johnson T, a Full Stack Developer building modern web applications, responsive digital experiences, API integrations, and AI-powered solutions.',
  opening: [
    { label: 'A STORY OF CURIOSITY & CREATION', title: ['From science', 'to code.'], text: 'Johnson T · Full Stack Developer · Creative Technologist', image: 'forest' },
    { label: '01 / THE FOUNDATION', title: ['Understanding.', 'Then creating.'], text: 'M.Sc. Chemistry · B.Ed. · 9+ years in education', image: 'laboratory' },
    { label: '02 / THE CRAFT', title: ['Clarity.', 'Logic. Motion.'], text: 'Thoughtful interfaces. Connected systems. Meaningful experiences.', image: 'workspace' },
    { label: '03 / THE NEXT CHAPTER', title: ['Built with', 'curiosity.'], text: 'Web platforms, CRM systems, and AI-powered experiences.', image: 'forest' },
  ],
  practice: [
    { title: 'Base', value: 'Chennai, Tamil Nadu, India' },
    { title: 'Foundation', value: 'M.Sc. Chemistry · 9+ years teaching' },
    { title: 'Stack', value: 'React, TypeScript, Python, Django, SQL' },
    { title: 'Focus', value: 'Web platforms, CRMs, AI automation' },
  ],
  navigation: [{ id: 'home', label: 'Home' }, { id: 'journey', label: 'Journey' }, { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' }, { id: 'projects', label: 'Projects' }, { id: 'experience', label: 'Experience' }, { id: 'contact', label: 'Contact' }],
  chapters: [
    { label: '01 / THE FOUNDATION', title: 'Understanding the world.', subtitle: 'Chemistry & education', text: 'Before writing code, I spent years understanding how things work through science and education.', detail: 'M.Sc. Chemistry · Bachelor of Education · 9+ years of teaching', qualities: 'Analytical thinking. Clear communication. A curiosity that never stood still.' },
    { label: '02 / THE TRANSITION', title: 'Following a new curiosity.', subtitle: 'Discovering technology', text: 'Curiosity gradually became a passion for technology. I discovered the power of programming and the ability to transform ideas into real-world solutions.', detail: 'Python Full Stack Development · Greens Technology', qualities: 'Learning frontend, backend, databases and APIs through practical projects.' },
    { label: '03 / THE TRANSFORMATION', title: 'Creating what comes next.', subtitle: 'Full stack development', text: 'Today, I build modern websites, applications, business platforms, and digital experiences by combining development, design, and automation.', detail: 'Frontend · Backend · APIs · Deployment', qualities: 'The discipline of science. The empathy of teaching. The possibilities of code.' },
  ],
  technologies: [
    { name: 'Frontend', description: 'Interfaces that feel intuitive, considered, and accessible.', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Next.js', 'Tailwind CSS'] },
    { name: 'Backend', description: 'The application logic and services behind the experience.', items: ['Python', 'Django', 'Node.js', 'REST APIs'] },
    { name: 'Data & Integration', description: 'Connecting information, identities, and useful services.', items: ['SQL', 'Lovable Cloud', 'API Integration', 'Authentication', 'Data Management'] },
    { name: 'Design & CMS', description: 'Thoughtful visual systems and content-focused websites.', items: ['Figma', 'UI/UX Design', 'WordPress', 'Responsive Design'] },
    { name: 'AI & Automation', description: 'Creative workflows that connect tools and reduce repetitive work.', items: ['n8n', 'AI Integrations', 'Workflow Automation', 'AI Content Tools'] },
  ],
  projects: [
    { title: 'Money Pechu', category: 'Financial Media Platform', description: 'A digital financial media platform delivering financial information, news, educational content, and market-related insights.', contribution: 'Responsive interfaces and content-driven digital experiences.', tags: ['Frontend', 'Content architecture', 'Responsive UI'], url: 'https://moneypechu.com/', image: 'money', github: '' },
    { title: 'Tiffin Coffee Range', category: 'Business Website', description: 'A modern business website designed to establish a professional digital presence and communicate the brand’s products and services.', contribution: 'Responsive frontend, modern UI implementation, and business-oriented user experience.', tags: ['Responsive design', 'Business website', 'UI development'], url: 'https://tiffincoffeerange.com/', image: 'placeholder', github: 'https://github.com/Johnrebu/TiffinCoffeeRange' },
    { title: 'Lead Hub CRM', category: 'CRM / Business Application', description: 'A lead management platform designed to support business operations, organize leads, and improve visibility into sales workflows.', contribution: 'Dashboard interfaces, lead management workflows, and data integration.', tags: ['React', 'Python', 'Database integration'], url: 'https://crm.tiffincoffeerange.com/', image: 'crm', github: 'https://github.com/Johnrebu/lead-hub' },
    { title: 'Personal Portfolio', category: 'Creative Development', description: 'My personal digital space showcasing my professional journey, development capabilities, and selected work.', contribution: 'Design, full-stack presentation, interactive storytelling, and deployment.', tags: ['React', 'TypeScript', 'GSAP'], url: 'https://colorful-journey-collection.lovable.app/', image: 'portfolio', github: 'https://github.com/Johnrebu/colorful-journey-collection' },
  ],
  process: [
    { title: 'Discovery', text: 'Understanding the problem and defining the solution.' },
    { title: 'Design', text: 'Creating user-friendly interfaces and experiences.' },
    { title: 'Development', text: 'Building frontend and backend functionality.' },
    { title: 'Integration', text: 'Connecting APIs, databases, and external services.' },
    { title: 'Optimization', text: 'Improving usability, responsiveness, and performance.' },
    { title: 'Deployment', text: 'Taking applications from development to production.' },
  ],
  experience: [
    { label: 'BUILDING', title: 'Full Stack Development', organization: 'Aionion Group', text: 'Website and application development, frontend and backend work, API integrations, and technical problem-solving.' },
    { label: 'THE FOUNDATION', title: 'Chemistry Teacher', organization: '9+ years in education', text: 'Explaining scientific concepts, analytical thinking, communication, mentoring, and knowledge sharing.' },
    { label: 'THE TRANSITION', title: 'Python Full Stack Development', organization: 'Greens Technology', text: 'Development training focused on frontend, backend, databases, and practical projects.' },
  ],
};
