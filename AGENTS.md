# Project architecture
- Keep the homepage journey's editable copy and project links in src/data/stackJourneyData.ts, with scene components in src/components/home/stack-journey, so content can change independently of animation.
- Scope GSAP and Lenis to the homepage and clean up on unmount; use native static scrolling for reduced-motion and touch visitors to preserve accessibility and other pages.
