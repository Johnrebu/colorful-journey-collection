import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { digitalJourney, journey } from '@/data/stackJourneyData';
export default function SurfaceHero() {
  return <section id="surface" className="journey-scene journey-hero" aria-labelledby="surface-heading">
    <div className="digital-landscape" aria-hidden="true"><div className="digital-horizon" /><div className="digital-terrain" /><div className="digital-mountain left" /><div className="digital-mountain right" /><div className="digital-beam" /></div>
    <div className="journey-sky" aria-hidden="true" />
    <div className="journey-hero-top"><span>A PORTFOLIO BY JOHNSON T</span><span>ENGINEERING × IMAGINATION</span></div>
    <div className="journey-hero-content"><p className="journey-eyebrow"><span className="journey-status" /> {journey.location} <span className="hero-coordinate">13.08° N / 80.27° E</span></p>
      <p className="digital-wordmark journey-reveal">{digitalJourney.hero.wordmark}</p>
      <h1 id="surface-heading">{digitalJourney.hero.headline.map((line,i) => <span className={`journey-reveal headline-${i}`} key={line}>{line}</span>)}</h1>
      <p className="journey-role journey-reveal">{digitalJourney.hero.role}</p><p className="journey-tagline journey-reveal">{digitalJourney.hero.description}</p>
      <div className="journey-actions journey-reveal"><a className="journey-button" href="#work">Explore My Work <ArrowUpRight size={17} /></a><a className="journey-button secondary" href="#my-journey">Discover My Journey <ArrowDown size={17} /></a></div>
    </div>
    <div className="journey-hero-bottom"><a href="#world" className="journey-descend"><ArrowDown size={18} /><span>SCROLL TO EXPLORE<small>Eight chapters. One continuous curiosity.</small></span></a><span className="journey-overline">01 — THE BEGINNING</span></div>
  </section>;
}
