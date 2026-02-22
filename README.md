# Legal Hero Section

A pixel-perfect hero section built as an internship assignment, replicating a legal work platform UI.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Framer Motion** — animations & floating effects
- **Lucide React** — icons
- **CSS** — responsive layout with custom classes

## Features

- Floating pill cards with staggered entry animations
- Infinite float loops with varied timing per card
- Portal card with typewriter effect
- Dark / light theme toggle with localStorage persistence
- Responsive layout — desktop shows scattered pills, mobile shows stacked list
- Background blob atmosphere

## Components

| Component | Description |
|-----------|-------------|
| `Pill` | Reusable floating pill card with icon, label, rotation |
| `PortalCard` | Message notification card with typewriter animation |
| `Blob` | Background decorative pill shapes |
| `ThemeToggle` | Dark/light mode button |

## Getting Started
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)