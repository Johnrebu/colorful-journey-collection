import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { journey } from "@/data/stackJourneyData";
export default function Contact() {
  return <section id="contact" className="journey-scene journey-contact" aria-labelledby="contact-heading"><div className="journey-sun" aria-hidden="true" /><p className="journey-overline">05 / A NEW BEGINNING</p><h2 id="contact-heading">Let's build something<br />that <em>lasts.</em></h2><p>Ready to Discuss Engineering Opportunities?<br />A good conversation is where it all begins.</p><div className="journey-actions"><a className="journey-button" href={journey.email}>Email me <ArrowUpRight size={17} /></a><a className="journey-button secondary" href={journey.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="journey-button secondary" href={journey.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><Link className="journey-button secondary" to="/resume">Resume & download ↗</Link></div><div className="journey-contact-footer"><span>JOHNSON T / {journey.location}</span><a href="#surface">Back to the surface ↑</a></div></section>;
}
