# Section animation

The home banner keeps the official React Bits [Side Rays](https://reactbits.dev/backgrounds/side-rays) effect. The rest of the site shares one low-contrast CSS ambient gradient behind the page content. It drifts slowly in the site's orange and warm-neutral palette, so the color stays continuous across section boundaries instead of creating separate panels.

The ambient layer follows the site's global motion toggle; `prefers-reduced-motion` leaves it still. The banner's Side Rays effect remains dynamically imported, visibility-aware, and reduced for mobile. Its component and license are in `components/react-bits/`.
