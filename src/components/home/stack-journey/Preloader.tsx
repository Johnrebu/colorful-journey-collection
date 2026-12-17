import { useEffect, useState } from "react";
import { journey } from "@/data/stackJourneyData";
export default function Preloader() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return <div className="journey-preloader"><span>{journey.name}<span className="journey-cursor">_</span></span><button onClick={() => setVisible(false)}>Skip intro</button></div>;
}
