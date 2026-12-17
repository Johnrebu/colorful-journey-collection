import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
const links = [{ label: 'Home', id: 'surface' }, { label: 'Journey', id: 'my-journey' }, { label: 'Technologies', id: 'technologies' }, { label: 'Projects', id: 'work' }, { label: 'Contact', id: 'contact' }];
export default function JourneyHeader() {
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState('surface');
  const [progress,setProgress] = useState(0);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); toggle.current?.focus(); };
  useEffect(() => {
    const onScroll = () => setProgress(window.scrollY / Math.max(1,document.documentElement.scrollHeight-window.innerHeight));
    window.addEventListener('scroll',onScroll,{ passive: true }); onScroll();
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-15% 0px -65% 0px' });
    links.forEach(link => { const element=document.getElementById(link.id); if(element) observer.observe(element); });
    return () => { window.removeEventListener('scroll',onScroll); observer.disconnect(); };
  },[]);
  useEffect(() => { if(open) panel.current?.querySelector<HTMLAnchorElement>('a')?.focus(); },[open]);
  return <header className={`digital-header ${progress > 0.01 ? 'scrolled' : ''}`}><Link to="/" className="digital-brand" aria-label="Johnson home">JOHNSON<span>.</span></Link><nav aria-label="Homepage"><div className="digital-desktop-links">{links.map(link => <a key={link.id} href={`#${link.id}`} aria-current={active===link.id ? 'location' : undefined}>{link.label}</a>)}</div><button type="button" className="digital-menu-toggle" ref={toggle} onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="digital-mobile-menu">{open ? <X/> : <Menu/>}</button>{open && <div id="digital-mobile-menu" ref={panel} className="digital-mobile-links" onKeyDown={event => { const items=Array.from(panel.current?.querySelectorAll<HTMLAnchorElement>('a') || []); const index=items.indexOf(document.activeElement as HTMLAnchorElement); if(event.key==='Escape') {event.preventDefault();close();} if(event.key==='Tab' && ((event.shiftKey && index===0)||(!event.shiftKey && index===items.length-1))) {event.preventDefault();items[event.shiftKey ? items.length-1 : 0]?.focus();} if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {event.preventDefault();items[event.key==='Home' ? 0 : event.key==='End' ? items.length-1 : (index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();} }}>{links.map(link => <a key={link.id} href={`#${link.id}`} onClick={close}>{link.label}</a>)}<Link to="/projects" onClick={close}>All portfolio pages ↗</Link></div>}</nav><div className="digital-scroll-meter" aria-hidden="true" style={{ transform: `scaleX(${progress})` }}/></header>;
}
