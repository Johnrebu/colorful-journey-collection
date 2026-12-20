import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
export default function useCinematicMotion(root: RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.cine-hero-copy > *', { y: 25, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out' });
        gsap.to('.cine-hero-image', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: .8 } });
        root.current?.querySelectorAll<HTMLElement>('[data-cine-reveal]').forEach(el => {
          gsap.from(el, { y: 28, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
        });
        root.current?.querySelectorAll<HTMLElement>('.cine-chapter-image, .cine-project-visual').forEach(el => {
          const image = el.querySelector('img');
          if (!image) return;
          gsap.fromTo(image, { scale: 1.08 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom center', scrub: .7 } });
        });
        gsap.from('.cine-process-line', { scaleX: 0, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: '#process', start: 'top 75%', end: 'bottom 65%', scrub: .6 } });
      }, root);
      return () => ctx.revert();
    });
    mm.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ duration: .8, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick);
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => mm.revert();
  }, [root]);
}
