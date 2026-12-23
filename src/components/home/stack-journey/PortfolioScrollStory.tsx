import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Code2, FlaskConical, MapPin, Sparkles } from 'lucide-react';
import { cinematic } from '@/data/stackJourneyData';
import forestAsset from '@/assets/cinematic-forest.webp.asset.json';
import mobileForestAsset from '@/assets/cinematic-forest-mobile.webp.asset.json';
import labAsset from '@/assets/cinematic-laboratory.webp.asset.json';
import workspaceAsset from '@/assets/cinematic-workspace.webp.asset.json';
import moneyAsset from '@/assets/project-money-pechu.webp.asset.json';
import crmAsset from '@/assets/project-lead-hub.webp.asset.json';

const assetUrl = (asset: { url: string }) => new URL(asset.url, 'https://colorful-journey-collection.lovable.app').href;
const images = { forest: assetUrl(forestAsset), laboratory: assetUrl(labAsset), workspace: assetUrl(workspaceAsset), money: assetUrl(moneyAsset), crm: assetUrl(crmAsset), portfolio: assetUrl(forestAsset) };
function useDesktopStory() {
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const update = () => setDesktop(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return { animated: desktop && !reduced, reduced: !!reduced };
}
function WorkRing() {
  const id = useId().replace(/:/g, '');
  return <a href="#projects" className="story-ring" aria-label="Explore selected work"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id={id} d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"/></defs><text><textPath href={`#${id}`} textLength="224">EXPLORE THE WORK · EXPLORE THE WORK · </textPath></text></svg><ArrowDownRight size={26} aria-hidden="true"/></a>;
}
function StoryFrame({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const beat = cinematic.opening[index];
  const start = index * .25;
  const opacity = useTransform(progress, index === 0 ? [0, .17, .25] : index === 3 ? [.67, .76, 1] : [start - .08, start + .01, start + .17, start + .25], index === 0 ? [1, 1, 0] : index === 3 ? [0, 1, 1] : [0, 1, 1, 0]);
  const scale = useTransform(progress, [start, start + .25], [1.03, 1.1]);
  const y = useTransform(progress, [Math.max(0, start - .05), start + .035], [30, 0]);
  return <motion.div className="story-frame" style={{ opacity }} aria-hidden="true"><motion.img src={images[beat.image as keyof typeof images]} alt="" style={{ scale }} decoding="async"/><div className="story-exposure"/><motion.div className="story-copy" style={{ y }}><p className="cine-label">{beat.label}</p><h2>{beat.title.map((line, i) => <span className="story-mask" key={line}><span>{i === 1 ? <em>{line}</em> : line}</span></span>)}</h2><p className="story-caption">{beat.text}</p></motion.div></motion.div>;
}
function AnimatedOpening() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: .0001 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', value => setActive(Math.min(3, Math.floor((value + .035) * 4))));
  return <section id="home" ref={ref} className="story-opening" aria-label="From science to code"><h1 className="sr-only">Johnson T — From science to code</h1><div className="story-viewport">{cinematic.opening.map((_, i) => <StoryFrame key={i} progress={progress} index={i}/>)}<div className="story-grain" aria-hidden="true"/><div className="story-topline"><span>JOHNSON T / CREATIVE TECHNOLOGIST</span><span>CHENNAI, INDIA · 13.08° N / 80.27° E</span></div><div className="story-footer"><div className="story-counter"><span>0{active + 1}</span><small>/ 04</small><motion.i style={{ scaleX: progress }}/><p>SCROLL TO DISCOVER</p></div><WorkRing/></div><div className="story-handover" aria-hidden="true"/></div></section>;
}
export function PortfolioOpening() {
  const { animated, reduced } = useDesktopStory();
  if (animated) return <AnimatedOpening/>;
  const beats = reduced ? [cinematic.opening[0]] : cinematic.opening.slice(0, 3);
  return <section id="home" className="story-natural" aria-label="From science to code">{beats.map((beat, index) => <article className="story-natural-scene" key={beat.label}><img src={index === 0 ? assetUrl(mobileForestAsset) : images[beat.image as keyof typeof images]} alt={index === 0 ? 'Golden light in a misty forest' : index === 1 ? 'Illustrative chemistry laboratory' : 'Illustrative development workspace'} decoding="async" loading={index === 0 ? 'eager' : 'lazy'}/><div className="story-exposure"/><motion.div className="story-copy" initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .85 }}><p className="cine-label">{beat.label}</p>{index === 0 ? <h1>From science<br/><em>to code.</em></h1> : <h2>{beat.title[0]}<br/><em>{beat.title[1]}</em></h2>}<p className="story-caption">{beat.text}</p>{index === 0 && <div className="cine-actions"><a href="#journey" className="cine-button">Explore my journey <ArrowDownRight size={16}/></a><a href="#projects" className="cine-text-link">Selected work <ArrowUpRight size={16}/></a></div>}</motion.div>{index === beats.length - 1 && <div className="story-natural-ring"><WorkRing/></div>}</article>)}</section>;
}
export function PracticeStrip() {
  const icons = [MapPin, FlaskConical, Code2, Sparkles];
  return <section className="cine-section story-practice" aria-labelledby="practice-title"><div data-cine-reveal><p className="cine-label">THE PRACTICE</p><h2 id="practice-title">A portfolio shaped by<br/><em>what came before.</em></h2></div><dl>{cinematic.practice.map((fact, i) => { const Icon = icons[i]; return <div key={fact.title} data-cine-reveal><Icon size={23} strokeWidth={1.3} aria-hidden="true"/><dt className="cine-label">{fact.title}</dt><dd>{fact.value}</dd></div>; })}</dl></section>;
}
type Project = typeof cinematic.projects[number];
function ProjectPicture({ project }: { project: Project }) {
  if (project.image === 'placeholder') return <div className="story-editorial"><span className="cine-label">BUSINESS / DIGITAL PRESENCE</span><strong>TC<span>R</span></strong><p>Tiffin Coffee Range</p><small>Screenshot unavailable · Visit the live website</small></div>;
  return <img src={images[project.image as keyof typeof images]} alt={project.image === 'crm' ? 'Public sign-in screen of Lead Hub CRM' : project.image === 'portfolio' ? 'Forest artwork from this portfolio' : `${project.title} website screenshot`} decoding="async"/>;
}
function WorkSheet({ project, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) {
  const start = (index - 1) / 3;
  const end = index / 3;
  const y = useTransform(progress, [start + .035, end - .035], index === 0 ? ['0%', '0%'] : ['105%', '0%']);
  const scale = useTransform(progress, [start, end], [1.08, 1]);
  return <motion.div className="story-sheet" style={{ y, zIndex: index }} aria-hidden="true"><motion.div className="story-sheet-inner" style={{ scale }}><ProjectPicture project={project}/></motion.div><span className="story-sheet-number">0{index + 1} / {project.category}</span></motion.div>;
}
function ProjectDetails({ project }: { project: Project }) {
  return <div className="story-project-details"><p>{project.description}</p><p className="cine-contribution"><span>MY CONTRIBUTION</span>{project.contribution}</p><div className="cine-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="cine-actions"><a href={project.url} target="_blank" rel="noopener noreferrer" className="cine-text-link">Visit {project.title} <ArrowUpRight size={16}/></a>{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="cine-text-link">GitHub ↗</a>}</div></div>;
}
function AnimatedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: .0001 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', value => setActive(Math.min(3, Math.floor(value * 3 + .5))));
  const goTo = (index: number) => {
    if (!ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (ref.current.offsetHeight - window.innerHeight) * index / 3, behavior: 'smooth' });
  };
  return <div className="story-work-run" ref={ref}><div className="story-work-stage"><div className="story-work-window">{cinematic.projects.map((project, i) => <WorkSheet key={project.title} project={project} index={i} progress={progress}/>)}</div><div className="story-work-index"><p className="cine-label">FOUR BUILDS / ONE CONNECTED PRACTICE</p><ol>{cinematic.projects.map((project, i) => <li key={project.title}><button onClick={() => goTo(i)} aria-current={active === i ? 'step' : undefined}><small>0{i + 1}</small>{project.title}<ArrowUpRight size={17}/></button></li>)}</ol><div aria-live="polite" aria-atomic="true"><ProjectDetails project={cinematic.projects[active]}/></div></div></div></div>;
}
export function PortfolioWork() {
  const { animated, reduced } = useDesktopStory();
  return <section id="projects" className="story-work" aria-labelledby="projects-title"><div className="cine-section story-work-heading"><div><p className="cine-label">05 / SELECTED WORK</p><h2 id="projects-title">Selected work.<br/><em>Real-world solutions.</em></h2></div><Link to="/projects" className="cine-text-link">Explore all projects <ArrowUpRight size={16}/></Link></div>{animated ? <AnimatedWork/> : <div className="story-work-list">{cinematic.projects.map((project, i) => <motion.article key={project.title} initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .8 }}><div className="story-project-picture"><ProjectPicture project={project}/></div><p className="cine-label">0{i + 1} / {project.category}</p><h3>{project.title}</h3><ProjectDetails project={project}/></motion.article>)}</div>}</section>;
}