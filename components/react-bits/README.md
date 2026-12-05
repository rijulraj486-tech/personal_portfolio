# React Bits source notes

This directory contains locally maintained React Bits source copied from the official TypeScript + CSS registry variants:

- [Spotlight Card](https://reactbits.dev/components/spotlight-card), `SpotlightCard-TS-CSS.json` — adapted to support semantic root tags, one-time reveal attributes, fine-pointer-only tracking, portfolio theme variables, and a restrained border/light palette.
- [Logo Loop](https://reactbits.dev/animations/logo-loop), `LogoLoop-TS-CSS.json` — used with static local SVG assets, a visible pause/resume control, reduced-motion handling, and no intro animation or drag gesture.

The original MIT + Commons Clause terms are in [LICENSE.md](./LICENSE.md). Use is permitted as part of this website; the component source is not offered for sale or redistribution on its own.

Reviewed but not installed: Animated Content and Split Text require GSAP (and the latter also `@gsap/react` plus the SplitText plugin) and hide content during initialization; Count Up uses Motion; Magic Bento uses HugeIcons. Equivalent one-time viewport reveal, accessible word split, and metric count-up behavior are implemented in `components/motion/` without adding an animation package. Fade Content duplicates that reveal system. Glare Hover was omitted so certificate documents remain unobscured and stable.


## V4.1 review and selection

Reviewed the official React Bits Light Rays, Side Rays, Dot Grid, Waves, Aurora, and Silk backgrounds, plus Tilted Card, Magnet, Blur Text, and Shiny Text. The official background demos use WebGL2 canvases with requestAnimationFrame; these were not added because several active graphics contexts would add unnecessary GPU work for ambient decoration. Blur Text requires Motion, while Shiny Text adds a canvas animation.

The portfolio uses local CSS equivalents for masked warm lighting in the existing hero, sparse dots in About, a fine grid in Technical Expertise, low-contrast waves in Research, a slow edge-focused aurora in Contact, and quiet introduction-only patterns on project case studies. Each section layer has a static fallback, observes viewport visibility, and pauses for reduced motion, the shared motion preference, and hidden tabs. Hero tilt and magnetic movement use short CSS transforms without added packages.

The hero motion follows the visual intent of Light Rays, Tilted Card, and Magnet while preserving the original image, crop, typography, and layout. The lighting remains peripheral and transform-only. Research case studies use waves; software case studies use the quieter grid. Contact uses the aurora-inspired CSS gradient rather than Silk, so the two are not combined.
