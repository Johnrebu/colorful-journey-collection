import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);
export default function useJourneyMotion(root: RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    // Touch devices retain native scrolling: no scroll hijacking or pinned scenes.
    mm.add('(prefers-reduced-motion: no-preference) and ((max-width: 767px) or (pointer: coarse))', () => {
      const ctx = gsap.context(() => {
        gsap.from('.journey-hero-content > *', {
          y: 28, opacity: 0, stagger: 0.1, duration: 1.05,
          delay: 1.1, ease: 'power3.out',
        });
        gsap.to('.journey-skyline.distant', {
          y: 65, ease: 'none',
          scrollTrigger: { trigger: '#surface', start: 'top top', end: 'bottom top', scrub: 0.5 },
        });
        gsap.to('.journey-orbit', {
          y: -45, rotation: 16, ease: 'none',
          scrollTrigger: { trigger: '#surface', start: 'top top', end: 'bottom top', scrub: 0.5 },
        });
        gsap.to('.journey-descend svg', { y: 6, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        root.current?.querySelectorAll<HTMLElement>('.journey-copy, .journey-work-heading, .journey-discovery > section, .journey-contact > h2, .journey-contact > .journey-actions').forEach(el => {
          gsap.from(el, {
            y: 32, opacity: 0, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          });
        });
        gsap.from('.journey-fragment', {
          x: (i) => i % 2 ? 28 : -28, y: 35, rotation: (i) => i % 2 ? -4 : 4,
          opacity: 0, stagger: 0.14, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.journey-interface-demo', start: 'top 85%', once: true },
        });
        gsap.from('.journey-demo-chart i', {
          scaleY: 0, transformOrigin: 'bottom', stagger: 0.06, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: '.journey-demo-chart', start: 'top 90%', once: true },
        });
        gsap.from('.journey-node', {
          scale: 0.85, opacity: 0, stagger: 0.09, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: '.journey-network', start: 'top 85%', once: true },
        });
        const path = root.current?.querySelector<SVGPathElement>('.journey-network path');
        if (path) {
          const length = path.getTotalLength();
          gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
            strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut',
            scrollTrigger: { trigger: '.journey-network', start: 'top 85%', once: true },
          });
        }
        const network = gsap.timeline({
          scrollTrigger: { trigger: '.journey-network', start: 'top 80%', end: 'bottom 20%', scrub: 0.6 },
        });
        network.to('.journey-packet', { attr: { cx: 80, cy: 210 }, ease: 'none' })
          .to('.journey-packet', { attr: { cx: 250, cy: 230 }, ease: 'none' })
          .to('.journey-packet', { attr: { cx: 420, cy: 210 }, ease: 'none' })
          .to('.journey-packet', { attr: { cx: 400, cy: 370 }, ease: 'none' });
        gsap.from('.journey-terminal', {
          y: 30, scale: 0.96, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.journey-terminal', start: 'top 90%', once: true },
        });
        gsap.from('.journey-data-row', {
          x: 12, opacity: 0, stagger: 0.12, duration: 0.65,
          scrollTrigger: { trigger: '.journey-table', start: 'top 90%', once: true },
        });
        root.current?.querySelectorAll<HTMLElement>('.journey-project').forEach(el => {
          gsap.from(el, {
            y: 45, scale: 0.96, opacity: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          });
          gsap.fromTo(el.querySelector('.journey-project-circle'), { y: 20, rotation: -12 }, {
            y: -20, rotation: 12, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          });
        });
        gsap.from('.journey-sun', {
          y: 90, scale: 0.85, ease: 'none',
          scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
        });
        root.current?.querySelectorAll<HTMLElement>('[data-counter]').forEach(el => {
          const counter = { value: 0 };
          gsap.to(counter, {
            value: Number(el.dataset.counter), duration: 1.5, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => { el.textContent = String(Math.round(counter.value)); },
            onInterrupt: () => { el.textContent = el.dataset.counter!; },
          });
        });
      }, root);
      return () => ctx.revert();
    });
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
