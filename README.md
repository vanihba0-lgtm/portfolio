# VASAGIRI ABHINAV — 3D Interactive Portfolio

An interactive, scroll-choreographed 3D developer and creative portfolio for **Vasagiri Abhinav** (B.E. CSIT undergraduate at MVSREC, Hyderabad), built with React, TypeScript, Vite, and Three.js.

## Features

- **Interactive 3D Stage (`DeadpoolScene`)**: Lazy-loaded Three.js WebGL scene rendering `/public/model.glb` with cursor-tracking head movement, scroll-choreographed camera/character keyframes, drag-to-orbit, floating embers, WebGL fallback, and `prefers-reduced-motion` support.
- **Interactive Quips & Stage HUD**: Click the 3D model or use the bottom-left Stage HUD `QUIP` button to cycle through fourth-wall-breaking quips.
- **Four Balanced Chapters**:
  - **01. Dossier** — Education (`MVSREC`, B.E. CSIT `2025–2029`) & Creative/Gamer Profile.
  - **02. Arsenal** — Engineering skills (`C`, `Python`, `SQL`), 3D & Game Engine (`Blender`, `Unreal Engine`), and Creative Disciplines.
  - **03. Missions** — Featured project (*Don't Help Sophia — 3D Horror Mystery Game*) and its Blender → Unreal Engine feature breakdown.
  - **04. Comms** — Social profiles (`Instagram`, `LinkedIn`, `GitHub`), one-click copyable email/phone, and origin details.
- **Responsive Navigation & Accessibility**: Desktop navbar with scroll progress indicator, mobile navigation drawer, skip-to-content link, and keyboard-accessible focus states.

## Tech Stack

- **Frontend**: React 19, TypeScript 5.8, Vite 6
- **3D Rendering**: Three.js (`GLTFLoader`)
- **Icons**: Lucide React

## Local Development

```bash
npm ci
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Attribution

Originally initialized in `krishnakashablalwani/abhinav-portfolio` by Krishna K Lalwani (`krishnakashablalwani`), with original commit history preserved. Independently maintained and expanded in `vanihba0-lgtm/portfolio` with the original owner's permission.

