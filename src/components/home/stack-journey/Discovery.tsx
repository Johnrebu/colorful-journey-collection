
import { Link, useSearchParams } from "react-router-dom";
import { journey, digitalJourney } from "@/data/stackJourneyData";
import { youtubeChannels } from "@/data/youtubeData";
import ServicesSection from "@/components/services/ServicesSection";
export default function Discovery() {
  const [params, setParams] = useSearchParams();
  const filters = ['All Content', 'Projects & CRM', 'AI Videos & Channels', 'Story', 'Wiki & Resume', 'Services'];
  const selected = filters.includes(params.get('content') || '') ? params.get('content')! : 'All Content';
  return <section id="beyond" className="journey-discovery" aria-labelledby="beyond-heading"><div className="creative-intro digital-reveal"><p className="journey-overline">07 / BEYOND DEVELOPMENT</p><h2 id="beyond-heading">Technology is only<br /><em>the beginning.</em></h2><div className="creative-ribbon">{digitalJourney.creative.map((name,i) => <div key={name}><span>0{i+1}</span><h3>{name}</h3></div>)}</div></div>
    <section aria-labelledby="discovery-heading"><p className="journey-overline">EXPLORE THE WHOLE JOURNEY</p><h2 id="discovery-heading">More than <em>one dimension.</em></h2><div className="journey-filters" role="group" aria-label="Content categories">{filters.map(filter => <button key={filter} aria-pressed={selected === filter} onClick={() => setParams(previous => { const next = new URLSearchParams(previous); if (filter === 'All Content') next.delete('content'); else next.set('content', filter); return next; }, { preventScrollReset: true })}>{filter}</button>)}</div><div className="journey-discovery-grid">{journey.discovery.filter(item => selected === 'All Content' || selected === item.category).map(item => <Link to={item.to} key={item.to}><span>{item.category} ↗</span><h3>{item.title}</h3><p>{item.detail}</p></Link>)}</div></section>
    <section aria-labelledby="channels-heading" className="journey-channels"><p className="journey-overline">BEYOND THE CODE</p><h2 id="channels-heading">AI video <em>creations.</em></h2><p>Generative storytelling, visual experiments and creative automation.</p><div className="journey-discovery-grid">{youtubeChannels.map(channel => <a key={channel.id} href={channel.url} target="_blank" rel="noopener noreferrer"><span>{channel.badge} ↗</span><h3>{channel.name}</h3><p>{channel.handle}</p><p>{channel.description}</p></a>)}</div><Link className="journey-text-link" to="/ai-videos">Explore the AI Videos Gallery ↗</Link></section>
    <div className="dark"><ServicesSection id="journey-services" /></div>
  </section>;
}
