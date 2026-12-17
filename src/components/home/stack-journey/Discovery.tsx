import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { journey } from "@/data/stackJourneyData";
import { youtubeChannels } from "@/data/youtubeData";
import ServicesSection from "@/components/services/ServicesSection";
export default function Discovery() {
  const [params, setParams] = useSearchParams();
  const filters = ['All Content', 'Projects & CRM', 'AI Videos & Channels', 'Story', 'Wiki & Resume', 'Services'];
  const selected = filters.includes(params.get('content') || '') ? params.get('content')! : 'All Content';
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) element.pause();
        else if (!reduced && window.matchMedia('(pointer: fine)').matches) element.play().catch(() => {});
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div className="journey-discovery">
    <section aria-labelledby="story-heading" className="journey-story"><p className="journey-overline">THE ORIGIN STORY</p><h2 id="story-heading">A different path.<br /><em>The same curiosity.</em></h2><div className="journey-story-grid">{journey.story.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><div className="journey-story-video"><div><h3>My Life Transformation</h3><p>Life Transformation Story · 100% AI Generated</p><small>Desktop autoplay when in view · use controls for sound</small></div><video ref={video} controls muted playsInline preload="none" src={journey.video} aria-label="Life Transformation Story" /></div></section>
    <section aria-labelledby="discovery-heading"><p className="journey-overline">EXPLORE THE WHOLE JOURNEY</p><h2 id="discovery-heading">More than <em>one dimension.</em></h2><div className="journey-filters" role="group" aria-label="Content categories">{filters.map(filter => <button key={filter} aria-pressed={selected === filter} onClick={() => setParams(previous => { const next = new URLSearchParams(previous); if (filter === 'All Content') next.delete('content'); else next.set('content', filter); return next; }, { preventScrollReset: true })}>{filter}</button>)}</div><div className="journey-discovery-grid">{journey.discovery.filter(item => selected === 'All Content' || selected === item.category).map(item => <Link to={item.to} key={item.to}><span>{item.category} ↗</span><h3>{item.title}</h3><p>{item.detail}</p></Link>)}</div></section>
    <section aria-labelledby="channels-heading" className="journey-channels"><p className="journey-overline">BEYOND THE CODE</p><h2 id="channels-heading">AI video <em>creations.</em></h2><p>Generative storytelling, visual experiments and creative automation.</p><div className="journey-discovery-grid">{youtubeChannels.map(channel => <a key={channel.id} href={channel.url} target="_blank" rel="noopener noreferrer"><span>{channel.badge} ↗</span><h3>{channel.name}</h3><p>{channel.handle}</p><p>{channel.description}</p></a>)}</div><Link className="journey-text-link" to="/ai-videos">Explore the AI Videos Gallery ↗</Link></section>
    <div className="dark"><ServicesSection id="journey-services" /></div>
  </div>;
}
