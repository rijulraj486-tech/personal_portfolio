# React Bits source notes

This directory contains locally maintained React Bits source copied from the official TypeScript + CSS registry variants:

- [Spotlight Card](https://reactbits.dev/components/spotlight-card), `SpotlightCard-TS-CSS.json` — adapted to support semantic root tags, one-time reveal attributes, fine-pointer-only tracking, portfolio theme variables, and a restrained border/light palette.
- [Logo Loop](https://reactbits.dev/animations/logo-loop), `LogoLoop-TS-CSS.json` — used with static local SVG assets, a visible pause/resume control, reduced-motion handling, and no intro animation or drag gesture.

The original MIT + Commons Clause terms are in [LICENSE.md](./LICENSE.md). Use is permitted as part of this website; the component source is not offered for sale or redistribution on its own.

Reviewed but not installed: Animated Content and Split Text require GSAP (and the latter also `@gsap/react` plus the SplitText plugin) and hide content during initialization; Count Up uses Motion; Magic Bento uses HugeIcons. Equivalent one-time viewport reveal, accessible word split, and metric count-up behavior are implemented in `components/motion/` without adding an animation package. Fade Content duplicates that reveal system. Glare Hover was omitted so certificate documents remain unobscured and stable.


## V4.1 review and selection

Reviewed the official React Bits Light Rays, Side Rays, Dot Grid, Waves, Aurora, and Silk backgrounds, plus Tilted Card, Magnet, Blur Text, and Shiny Text. The official background demos use WebGL2 canvases with requestAnimationFrame; these were not added because several active graphics contexts would add unnecessary GPU work for ambient decoration. Blur Text requires Motion, while Shiny Text adds a canvas animation.

The portfolio uses local CSS equivalents for masked warm lighting in the existing hero, sparse dots in About, a fine grid in Technical Expertise, low-contrast waves in Research, a slow edge-focused aurora in Contact, and quiet introduction-only patterns on project case studies. Each section layer has a static fallback, observes viewport visibility, and pauses for reduced motion, the shared motion preference, and hidden tabs. Hero tilt and magnetic movement use short CSS transforms without added packages.

The hero motion follows the visual intent of Light Rays, Tilted Card, and Magnet while preserving the original image, crop, typography, and layout. The lighting remains peripheral and transform-only. Research case studies use waves; software case studies use the quieter grid. Contact keeps its aurora-inspired CSS gradient, independent of the hero renderer.

## V7.2 hero background

- Replaced Silk with the official free [Floating Lines TypeScript + CSS background](https://reactbits.dev/backgrounds/floating-lines), copied from the [FloatingLines-TS-CSS registry source](https://reactbits.dev/r/FloatingLines-TS-CSS.json). It is the single continuous renderer in the homepage hero.
- The implementation uses native WebGL2 and adds no package dependencies. Two flowing ribbons use the requested ivory/peach/orange and navy/copper palettes; the left side is softly masked to keep the text clear.
- The renderer pauses when the hero leaves view, the tab is hidden, the global motion control is paused, or reduced motion is requested. A static CSS gradient remains visible if WebGL2 is unavailable.
- The existing `profile.portrait` image field is reused. The supplied transparent portrait is the local fallback; replacement inputs and internal workflow notes remain in the ignored local `private-reference/` directory.

The component is included under the terms in [LICENSE.md](./LICENSE.md). It is part of this portfolio website and is not distributed as a standalone component.

## V7.3 composition refinement

- Reduced line density, thickness, glow, and speed; aligned the two wave angles to keep the ribbons coherent while retaining gentle fine-pointer response.
- Shifted desktop intensity toward the portrait and lower-right with a soft radial mask. At tablet and mobile widths, a vertical gradient keeps the stacked content clear while leaving motion visible around the portrait and lower edge.
- Mobile uses fewer, finer lines and lower amplitude. The canvas still spans the complete hero at every breakpoint.

## V7.4 background composition

- The wave layer now combines a broad diagonal sweep and portrait-side radial focus, intersected with a soft exclusion mask over the text group. Tablet and mobile use a stacked-content exclusion mask as well.
- Added a lightweight CSS gradient drift and a broad portrait glow. Both follow the same active state as Floating Lines, so they pause with the global control, reduced motion, hidden tabs, and offscreen state.
- The ambient gradients remain static fallbacks beneath the single WebGL renderer. No new package or CMS changes were added.

## V7.5 rendering correction

- Added quality `90` to the Next.js image allowlist; the hero portrait continues to request quality `90`, while the Sanity remote pattern, WebP format, and cache TTL remain unchanged.
- Replaced the multi-mask composition on the WebGL container with a dedicated, softly feathered theme protection layer above the renderer. The layer uses a responsive radial gradient over desktop copy and a centered gradient over stacked tablet/mobile content.
- Localized dark-mode copper/amber light around the portrait against the midnight navy base. The protection gradient stays fixed while the ambient field and portrait glow move.

## V7.6 motion visibility

- Kept the static content protector but narrowed its desktop footprint to the text column and shortened its mobile coverage so the portrait and lower edge remain visible.
- Distributed Floating Lines across upper, middle, and lower wave bands, reduced edge fading, and strengthened fine-pointer response without enabling click effects or touch interaction.
- Increased the ambient gradient and portrait glow travel modestly. Both remain tied to the existing motion, visibility, and reduced-motion state.

## V7.7 fluid hero background

- Replaced Floating Lines with the official free [Liquid Ether component](https://reactbits.dev/backgrounds/liquid-ether), copied from its TypeScript + CSS registry source. It uses one native WebGL2 fluid renderer and adds no package dependencies.
- Compared Liquid Ether with [Aurora](https://reactbits.dev/backgrounds/aurora), [Color Bends](https://reactbits.dev/backgrounds/color-bends), and [Gradient Waves](https://reactbits.dev/backgrounds/gradient-waves). Aurora is concentrated at the top edge, Color Bends requires Three.js, and Gradient Waves has a satin/ribbon appearance. Liquid Ether better fits the full-hero fluid brief.
- Set the renderer to the requested ivory/peach/orange and midnight/navy/copper palettes, with low-force autonomous flow and gentle fine-pointer response. Touch has no pointer force.
- Added a `paused` renderer setting so the portfolio motion toggle, reduced-motion preference, offscreen observer, and hidden-tab state stop simulation work. The static theme gradient remains behind the transparent canvas as the no-WebGL fallback.
- Removed the obsolete Floating Lines renderer and its text-protection layer. Portrait, content, and CMS fields remain unchanged; the portrait image quality allowlist still includes `90`.

## V7.8 responsive hero

- Kept the approved desktop hero grid and created tablet/mobile grid areas for the existing identity, portrait, and professional content. The CMS-driven content remains a single semantic set with one H1.
- Mobile places the identity and portrait together above the headline, description, CTAs, and technology row. The image uses the existing transparent portrait and a top-aligned upper-body crop on compact screens.
- Mobile Liquid Ether uses a softer copper/amber palette, lower intensity, broader cursor strokes, and additional velocity smoothing to reduce sharp saturated patches. Desktop renderer settings are unchanged.
- Kept CTA labels and destinations from Sanity, made buttons at least 44px tall, and stacks them on narrow screens to prevent wrapping. The mobile menu pushes hero content below the open menu.

## V7.9 mobile polish

- Tuned the compact hero identity to present the designation and name across readable wrapped lines, with the CMS name and final-V accent preserved.
- Added top breathing room and a soft alpha fade at the bottom of the mobile portrait crop, plus responsive separation before the hero headline.
- Softened the compact Liquid Ether palette and flow intensity, increased stroke spread and viscosity, and lowered the canvas opacity. Desktop renderer settings remain unchanged.
- Hid the homepage About preview portrait at narrow mobile widths so its CMS introduction follows the hero directly; the About page and desktop preview retain the image.
