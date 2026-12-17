import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);
export default function useJourneyMotion(root: RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({ duration: 0.85, smoothWheel: true, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      const ctx = gsap.context(() => {
        gsap.from('.journey-reveal', { y: 35, opacity: 0, duration: 1.1, delay: 0.8, ease: 'power3.out' });
        gsap.to('.journey-skyline.distant', { y: 130, ease: 'none', scrollTrigger: { trigger: '#surface', start: 'top top', end: 'bottom top', scrub: 1 } });
        gsap.to('.journey-orbit', { y: -70, ease: 'none', scrollTrigger: { trigger: '#surface', start: 'top top', end: 'bottom top', scrub: 1 } });
        gsap.from('.journey-fragment', { x: (i) => i % 2 ? 100 : -100, y: (i) => i * 35, rotation: (i) => i % 2 ? -7 : 7, opacity: 0.25, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '#interface', start: 'top top', end: '+=650', pin: true, scrub: 1 } });
        gsap.fromTo('.journey-packet', { attr: { cx: 250, cy: 80 } }, { attr: { cx: 420, cy: 210 }, ease: 'none', scrollTrigger: { trigger: '#logic', start: 'top top', end: '+=500', pin: true, scrub: 1 } });
        gsap.from('.journey-data-row', { opacity: 0.15, x: 15, stagger: 0.15, scrollTrigger: { trigger: '#data', start: 'top 50%', end: 'center center', scrub: 1 } });
        const strip = root.current?.querySelector<HTMLElement>('.journey-strip');
        const viewport = root.current?.querySelector<HTMLElement>('.journey-strip-viewport');
        if (strip && viewport) gsap.to(strip, { x: () => -(strip.scrollWidth - viewport.clientWidth), ease: 'none', scrollTrigger: { trigger: '#work', start: 'top top', end: () => `+=${strip.scrollWidth - viewport.clientWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
        root.current?.querySelectorAll<HTMLElement>('[data-counter]').forEach(el => {
          const end = Number(el.dataset.counter);
          const counter = { value: 0 };
          gsap.to(counter, { value: end, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { el.textContent = String(Math.round(counter.value)); } });
        });
      }, root);
      return () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => mm.revert();
  }, [root]);
}
