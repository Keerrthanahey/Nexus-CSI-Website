<div align="center">

# CSI VIT Chennai — Nexus

**A macOS-inspired interactive desktop experience for the Computer Society of India, VIT Chennai Student Chapter.**

[![Live Website](https://img.shields.io/badge/Live%20Website-Open-66e5ff?style=for-the-badge)](https://keerrthanahey.github.io/Nexus-CSI-Website/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deployed%20with-GitHub%20Pages-222?style=flat-square&logo=github)](https://pages.github.com/)

[**Visit the website →**](https://keerrthanahey.github.io/Nexus-CSI-Website/) · [Repository](https://github.com/Keerrthanahey/Nexus-CSI-Website)

</div>

---

## Overview

Nexus is an interactive, desktop-style website for CSI VIT Chennai. Instead of a conventional scrolling landing page, visitors explore the chapter through a familiar desktop interface with app windows, desktop shortcuts, a dock and a Launchpad.

The experience combines a dark, futuristic visual identity with macOS-inspired interaction patterns, animated ambient backgrounds and responsive layouts.

## Explore the desktop

| App | What it contains |
| --- | --- |
| **About CSI** | Introduction to CSI and the VIT Chennai student chapter. |
| **Domains** | Technology domains and areas to explore. |
| **Projects** | Student projects and work in progress. |
| **Events** | Chapter events, workshops and hackathon information. |
| **Teams** | Chapter divisions and working groups. |
| **Our People** | The people behind the chapter. |
| **Join CSI** | Ways to get involved with the community. |
| **Contact** | Chapter contact information and links. |
| **Journey** | Chapter history and selected milestones. |
| **Gallery** | Filterable categories for events, workshops, hackathons, technical sessions and team moments. |
| **Resources** | Searchable learning links, roadmaps and technical references, with session-based saving. |
| **Nova** | A local interactive chapter guide with predefined answers to common questions. |
| **Terminal** | A simulated CSI command-line interface for exploring the website. |

> **Content note:** Gallery tiles are currently designed as placeholders. Replace them with approved chapter photographs. Nova currently uses local predefined responses; it is not connected to a live AI service. Update sample people, project and event details with verified chapter information before using them as official records.

## Interface highlights

- macOS-inspired menu bar, desktop shortcuts, app windows, dock and Launchpad.
- Animated ambient wallpaper, gradients, subtle grid effects and pointer glow.
- Hover states, dock magnification, window transitions and keyboard shortcuts.
- Searchable app launcher and simulated terminal.
- Responsive styling and reduced-motion support.

## Tech stack

- **React 18** — component-based UI.
- **Vite 6** — development server and production build.
- **Framer Motion** — interface transitions and animations.
- **Lucide React** — interface icons.
- **CSS** — custom desktop styling, effects and responsive behavior.
- **GitHub Pages + GitHub Actions** — deployment.

## Run locally

**Requirements:** Node.js 20 or later and npm.

```bash
git clone https://github.com/Keerrthanahey/Nexus-CSI-Website.git
cd Nexus-CSI-Website
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

## Build for production

```bash
npm run build
npm run preview
```

## Deployment

The website is published using **GitHub Pages**. A push to the `main` branch triggers the workflow at `.github/workflows/deploy.yml`, which installs dependencies, builds the Vite app and deploys the `dist` directory.

- **Live URL:** https://keerrthanahey.github.io/Nexus-CSI-Website/
- **Deployment workflow:** https://github.com/Keerrthanahey/Nexus-CSI-Website/actions/workflows/deploy.yml

Vite is configured with a relative asset base (`./`) so built assets resolve correctly under the repository's GitHub Pages project path.

## Project structure

```text
Nexus-CSI-Website/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-change`.
3. Make your changes and run `npm run build`.
4. Commit your work and open a pull request.

For chapter-specific content, use confirmed CSI VIT Chennai information and approved photographs.

---

<div align="center">

**CSI VIT Chennai** · Nexus Community Desktop

</div>
