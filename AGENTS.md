# Project architecture
- Resolve CDN asset pointers against the published Lovable origin for external hosting; keep the Netlify asset proxy before the SPA fallback so image requests never receive HTML.
- Keep the homepage journey's editable copy and project links in src/data/stackJourneyData.ts, with scene components in src/components/home/stack-journey, so content can change independently of animation.
- Scope GSAP and Lenis to the homepage and clean up on unmount; use native scrolling with unpinned animations on touch devices and static scenes for reduced motion to preserve accessibility and other pages.
- Keep AI Gateway calls and grounding prompts in the portfolio-chat Cloud function; refresh its public content snapshot with bun run sync:portfolio after portfolio edits so visitors receive current facts.
