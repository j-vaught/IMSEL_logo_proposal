# IMSEL Logo Redesign Proposal

Proposed modular visual identity for the **Integrated Multiphysics & Systems Engineering Laboratory (IMSEL)** at the University of South Carolina.

- **Full Design Proposal PDF:** [IMSEL_Logo_Redesign_Proposal.pdf](IMSEL_Logo_Redesign_Proposal.pdf)

## Overview

The system centers on a chamfered **IMSEL Monolith** that stands cleanly on its own for general laboratory use and expands rightward to accommodate swappable, track-coded icons for each research group across PowerPoint slides, videos, websites, and physical hardware.

### Light Slide System
![IMSEL Light Overview Figure](proposal/figures/logo-system-overview.png)

### Dark Video System
![IMSEL Dark Overview Figure](proposal/figures/logo-system-dark.png)

### Print-Friendly Outline System
![IMSEL Print-Friendly Overview Figure](proposal/figures/logo-system-print.png)

### Pure Monochrome System
![IMSEL Monochrome Overview Figure](proposal/figures/logo-system-mono.png)

### Standalone Square Icon Tiles
![IMSEL Standalone Icon Tiles](proposal/figures/icon-tiles-comparison.png)

### Web, GitHub & Social Avatars + Title-Slide Orbital Lockup
![IMSEL Social Avatars and Orbital Lockup](proposal/figures/social-and-orbit.png)

### Motion Concept
![IMSEL Expanding Motion Intro](assets/video/imsel-intro-dark.gif)

*(Full 30 fps MP4 versions for [dark](assets/video/imsel-intro-dark.mp4) and [light](assets/video/imsel-intro-light.mp4) backgrounds are included in `assets/video/`.)*

## Repository Contents

- `IMSEL_Logo_Redesign_Proposal.pdf` — Design rationale, geometric specification, and color reference (compiled from `proposal/proposal.typ`).
- `proposal/figures/` — Standalone Typst figure sources (`.typ`) importing the vector SVGs directly, plus compiled vector `.pdf` figures ready for LaTeX/Typst report insertion.
- `assets/png/light-slides/` & `assets/png/dark-slides/` — High-resolution transparent PNG lockups for light and dark backgrounds.
- `assets/png/print-outline/` & `assets/png/print-mono/` — Print-friendly white-with-black-outline PNGs (track-accented and pure monochrome for all 9 variants).
- `assets/png/icons-dark-tile/`, `assets/png/icons-color-tile/`, & `assets/png/icons-print-tile/` — Standalone `512×512` chamfered square icons across all three styles.
- `assets/png/orbit/` — Wide transparent orbital hero lockups (base `IMSEL` surrounded by all 7 track icons) for title slides and website headers.
- `assets/png/social/` — Circle-safe `1024×1024` profile avatars (`wordmark` for GitHub/LinkedIn/YouTube profiles and padded `icon` for favicons and compact badges).
- `assets/svg/` — Matching editable vector SVGs for every lockup and standalone icon.
- `assets/video/` — Compact `.gif` and `.mp4` renders of the expanding motion intro.
- `generate-assets.mjs` — Script to regenerate all SVGs, PNGs, MP4s, and GIFs (`node generate-assets.mjs`; requires `rsvg-convert` and `ffmpeg`).
