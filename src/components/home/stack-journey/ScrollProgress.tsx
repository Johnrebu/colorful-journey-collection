import { useEffect, useState } from "react";
import { digitalJourney } from "@/data/stackJourneyData";
export default function ScrollProgress() {
  const [active, setActive] = useState('surface');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-20% 0px -45% 0px' });
    digitalJourney.sections.forEach(layer => { const el = document.getElementById(layer.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <nav className="journey-progress" aria-label="Journey chapters">{digitalJourney.sections.map((layer, i) => <a key={layer.id} href={`#${layer.id}`} aria-current={active === layer.id ? 'step' : undefined}><span>{layer.label}</span><i aria-hidden="true" /> <b className="sr-only">{i + 1}</b></a>)}</nav>;
}
