# DHANANJAYA — THE SERIES

A cinematic, streaming-inspired portfolio for **Dhananjaya S.**: Information Science and Engineering student at P.E.S. College of Engineering, Mandya, building Data Engineering and AI projects with Python, SQL and AWS.
Every section is an episode, every project is an Original, and the whole site plays like a series.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed as-is to Vercel, Netlify, GitHub Pages or any static host.

## Updating the content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).** Every component reads from it.

| To change… | Edit |
| --- | --- |
| Name, intro, email, LinkedIn, GitHub | `profile` |
| A project, or a new one | `projects` (add an object; it appears in Originals, the overlay, the resume sheet and the counts) |
| Achievements / courses | `achievements`, `certifications` (add `link:` to a course to make its card clickable) |
| Skills and their "where it's used" notes | `skillCategories`, `skillEvidence` |
| Seasons and episodes (My Journey) | `seasons` |
| Top Picks row | `topPicks` |
| ▶ Play Intro highlight reel | `introSlides` |
| Profile order (Recruiter / Developer / Creative) | `viewerProfiles` |
| Opening studio card text | `profile.originalLabel` |

Project posters are generated from each project's `palette` and `motif` (`drop`, `grid`, `cloud`, `community`) — no images needed.

## Add your photo

Right now a placeholder silhouette is shown. To use your own photo:

1. Put a high-resolution photo at the project root as `pic1.jpeg`, and a background-removed cutout with the same framing as `pic.png`.
2. Run `npm run images` — this builds responsive WebP portraits and the social share image into `public/assets/`.
3. In `src/data/portfolio.ts`, set `const HAS_PHOTO = true;`.

## Add your resume

Until a PDF is configured, the site shows the designed resume sheet and the download buttons become "Request a copy" (email). To enable the PDF:

1. Copy your resume to `public/assets/Dhananjaya_S_Resume.pdf`.
2. In `src/data/portfolio.ts`, set `resumePdf: '/assets/Dhananjaya_S_Resume.pdf'`.

## What's inside

```
src/
  data/portfolio.ts        ← single source of truth
  App.tsx                  ← stages: opening → profile select → home; overlays
  components/
    OpeningSequence        ← black → studio card → DHANANJAYA → THE SERIES → portrait → ▶ PLAY
    ProfileSelector        ← "Who's watching?" (changes section order only)
    Navbar                 ← hide-on-scroll nav, profile switcher, mobile menu
    Hero                   ← billboard: parallax portrait, particles, light streaks, floating chips
    PlayIntro              ← ▶ Play Intro: highlight reel (pause, ← →, tap zones)
    ContinueWatching       ← cards with real "watched" progress bars
    About                  ← The Pilot
    Seasons / EpisodeCard  ← My Journey as seasons and episodes
    Originals / ProjectCard← pinned horizontal sequence on desktop, swipe rail on touch
    ProjectModal           ← full-screen project overlay with a shared-element transition
    TopPicks               ← Top Picks row
    Skills                 ← skill genres; each card shows where the skill appears
    Achievements           ← award-poster cards + course rail
    ResumeViewer/ResumeModal ← designed resume sheet, optional PDF viewer
    FinalCTA               ← TO BE CONTINUED… + contact links
    CustomCursor, fx.tsx   ← cursor states, magnetic buttons, 3D tilt, text reveals, particles
  hooks/                   ← Lenis smooth scroll + scroll lock, media queries, watch progress
scripts/build-images.mjs   ← portrait/share-image pipeline (sharp)
```

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

## Accessibility and performance

- `prefers-reduced-motion` is respected: smooth scroll, the custom cursor, tilt, particles, grain and the pinned horizontal scroll turn off, and the opening jumps straight to its final frame.
- Hover effects only run on devices with a precise pointer. Touch devices get tap interactions and native swipe rails.
- Overlays close with Esc, and the highlight reel supports Space and the ← → keys.

## Keyboard shortcuts

- **Opening:** Enter or Esc skips it.
- **Play Intro:** Space pauses, ← and → change slides, Esc closes.
- **Project and resume overlays:** Esc closes.
