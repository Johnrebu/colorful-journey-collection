import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { journey } from "@/data/stackJourneyData";
import portrait from "@/images/johnson-professional.jpg";
export default function SurfaceHero() {
  return <section id="surface" className="journey-scene journey-hero" aria-labelledby="surface-heading">
    <div className="journey-sky" aria-hidden="true" /><div className="journey-orbit" aria-hidden="true" />
    <svg className="journey-skyline distant" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true"><path d="M0 360V230H80V180H120V250H190V160H210V120H235V160H260V245H350V200H380V140H415V200H440V260H550V170H600V250H680V100H700V60H720V100H755V225H840V170H895V240H980V130H1040V230H1150V180H1190V260H1300V170H1350V240H1440V360Z" /></svg>
    <svg className="journey-skyline foreground" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200V130H130V80H220V140H340V100H420V160H590V80H680V130H800V60H880V130H1010V100H1130V150H1240V70H1330V130H1440V200Z" /></svg>
    <div className="journey-hero-top"><span>PORTFOLIO / DESCEND THROUGH THE STACK</span><a href="#work">Skip to projects <ArrowUpRight size={14} /></a></div>
    <div className="journey-hero-content"><p className="journey-eyebrow"><span className="journey-status" /> {journey.location} · Open to opportunities</p>
      <p className="journey-overline">THE SURFACE — LAYER 00</p><h1 id="surface-heading" className="journey-reveal">Johnson <em>T.</em></h1>
      <p className="journey-role">{journey.role}</p><p className="journey-tagline">I build everything you see,<br /><em>and everything you don't.</em></p>
      <div className="journey-actions"><Link className="journey-button" to="/projects">View My Projects <ArrowUpRight size={17} /></Link><Link className="journey-button secondary" to="/contact">Contact Me</Link><Link className="journey-text-link" to="/about">Read My Story ↗</Link></div>
    </div>
    <div className="journey-hero-bottom"><a href="#interface" className="journey-descend"><ArrowDown size={18} /><span>SCROLL TO DESCEND<small>A journey through the stack</small></span></a><div className="journey-signature"><img src={portrait} alt="Johnson T" width="48" height="48" /><span>From Educator to<br /><strong>Full-Stack Engineer</strong></span></div></div>
  </section>;
}
