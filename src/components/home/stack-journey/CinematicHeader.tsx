import { useEffect, useState } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { cinematic } from '@/data/stackJourneyData';
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger, SheetClose } from '@/components/ui/sheet';
export default function CinematicHeader() {
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      for (const item of [...cinematic.navigation].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * .35) { setActive(item.id); break; }
      }
    };
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className={`cine-header ${progress > .01 ? 'is-scrolled' : ''}`}>
    <div className="cine-progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
    <a className="cine-brand" href="#home" aria-label="Johnson T, back to home">JT<span>®</span></a>
    <nav className="cine-desktop-nav" aria-label="Homepage navigation">{cinematic.navigation.map(item => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}</nav>
    <a className="cine-header-contact" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
    <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><button className="cine-menu-button" aria-label="Open navigation"><Menu size={23} /></button></SheetTrigger><SheetContent className="cine-drawer"><SheetTitle>Explore the journey</SheetTitle><SheetDescription>Johnson T · Full Stack Developer</SheetDescription><nav aria-label="Mobile homepage navigation">{cinematic.navigation.map((item, i) => <SheetClose asChild key={item.id}><a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}><small>0{i + 1}</small>{item.label}<ArrowUpRight size={18}/></a></SheetClose>)}</nav></SheetContent></Sheet>
  </header>;
}
