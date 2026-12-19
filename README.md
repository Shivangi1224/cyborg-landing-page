# AUGMENT: Human × Machine

A concept landing page exploring human–machine augmentation — from medical implants and bionic limbs to brain–computer interfaces.

## Overview

- **Interactive 3D Hero:** A lazy-loaded Three.js cybernetic core (`Hero3D`) with pointer-reactive tilt, orbit controls, and a static fallback for reduced-motion or non-WebGL environments.
- **Core Augmentations:** Overview of real-world and emerging augmentation domains (Medical Implants, Bionic Limbs, Brain–Computer Links) with interactive telemetry selection.
- **History & Boot Log:** Milestone timeline (`1958`–`2004`) paired with a scroll-triggered terminal log.
- **How It Works:** Four-stage closed-loop architecture (`Sense → Decode → Act → Adapt`).
- **Stay Connected:** Accessible email signup form with validation and confirmation state.

## Tech Stack

- **Framework:** React 18, Vite 4
- **Styling:** Tailwind CSS 3
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion
- **Icons:** Lucide React

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero3D.jsx      # Interactive Three.js core & WebGL fallback
│   │   ├── Modules.jsx     # Core Augmentations cards
│   │   └── Navbar.jsx      # Fixed navigation & mobile drawer
│   ├── App.jsx             # Main layout, hero, and cursor glow
│   ├── Sections.jsx        # History, Pipeline, and Uplink sections
│   ├── index.css           # Base styles, HUD panels, and glitch effects
│   └── main.jsx
└── index.html
```

## Getting Started

```bash
npm install
npm run dev
```

Build and preview for production:

```bash
npm run build
npm run preview
```
