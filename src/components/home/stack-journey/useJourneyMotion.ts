import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
export default function useJourneyMotion(root: RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({ duration: 0.8, smoothWheel: true, anchors: { offset: -80 } });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      const ctx = gsap.context(() => {
        gsap.from('.journey-reveal', { y: 35, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out' });
        gsap.to('.digital-landscape', { scale: 1.2, y: 120, ease: 'none', scrollTrigger: { trigger: '#surface', start: 'top top', end: 'bottom top', scrub: 1 } });
        gsap.to('.digital-corridor', { scale: 1.5, ease: 'none', scrollTrigger: { trigger: '#world', start: 'top bottom', end: 'bottom top', scrub: 1.5 } });
        root.current?.querySelectorAll('.digital-reveal').forEach(el => gsap.from(el, { y: 45, opacity: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
        const strip = root.current?.querySelector<HTMLElement>('.journey-strip');
        const viewport = root.current?.querySelector<HTMLElement>('.journey-strip-viewport');
        if (strip && viewport) {
          gsap.to(strip, { x: () => -Math.max(0,strip.scrollWidth - viewport.clientWidth), ease: 'none', scrollTrigger: { trigger: '#work', start: 'top top', end: () => `+=${Math.max(600,strip.scrollWidth - viewport.clientWidth)}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
        }
      }, root);
      return () => { ctx.revert(); lenis.off('scroll', ScrollTrigger.update); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => mm.revert();
  }, [root]);
}
