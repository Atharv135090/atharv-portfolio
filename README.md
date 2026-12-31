# ATHARV — THE SERIES

A cinematic, streaming-inspired portfolio for **Atharv Shinde**: Java Backend / Full Stack Developer and B.E. Computer Engineering student at Smt. Kashibai Navale College of Engineering, Pune (SPPU).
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
| Name, intro, email, phone, social links | `profile` |
| A project, or a new one | `projects` (appears in Originals, the overlay, the resume sheet and the counts). Set `upcoming: true`, `status` and `stackGroups` for planned work such as OraSketch: it gets a pulsing `COMING SOON` badge, no GitHub/Live buttons, and is counted separately from completed Originals. |
| Achievements / certifications | `achievements`, `certifications` |
| Skills and their "where it's used" notes | `skillCategories`, `skillEvidence` |
| Seasons and episodes (My Journey) | `seasons` |
| Top Picks row | `topPicks` |
| ▶ Play Intro highlight reel | `introSlides` |
| Profile order (Recruiter / Developer / Creative) | `viewerProfiles` |
| Opening studio card text | `profile.originalLabel` |
| Technical publication card | `publication` |

**Resume:** the live PDF is `public/assets/atharv_shinde_java_fullstack_developer.pdf`; its path and download filename are stored in `profile.resumePdf` and `profile.resumeFileName`. Replace the PDF and update those fields if the filename changes.

**Spring Boot Masterclass:** the separate Technical Publication card is driven by `publication` and stays hidden while both `publication.pdf` and `publication.gumroadUrl` are unset. Add only a real local PDF path (for example `/assets/spring-boot-masterclass.pdf`) or a public Gumroad **product** URL. Never use the Gumroad seller dashboard as a visitor link.

**Photo:** `pic1.jpeg` is the high-resolution photo and `pic.png` is the background-removed cutout with the same framing. Replace both, then run:

```bash
npm run images
```

This rebuilds the responsive WebP portraits (`420w`, `720w`, `1100w`) and the 1200×630 JPEG social share image in `public/assets/`.

## What's inside

```
src/
  data/portfolio.ts        ← single source of truth
  App.tsx                  ← stages: opening → profile select → home; overlays
  components/
    OpeningSequence        ← black → studio card → ATHARV → THE SERIES → portrait → ▶ PLAY
    ProfileSelector        ← "Who's watching?" (changes section order only)
    Navbar                 ← hide-on-scroll nav, profile switcher, mobile menu
    Hero                   ← billboard: parallax portrait, particles, light streaks, floating chips
    PlayIntro              ← ▶ Play Intro: zoom into portrait → highlight reel (pause, ← →, tap zones)
    ContinueWatching       ← cards with real "watched" progress bars
    About                  ← The Pilot
    Seasons / EpisodeCard  ← My Journey as seasons and episodes
    Originals / ProjectCard← pinned horizontal sequence on desktop, swipe rail on touch
    ProjectModal           ← full-screen project overlay with a shared-element transition
    TopPicks               ← Top Picks highlight row
    Skills                 ← skill genres; each card shows where the skill appears
    Achievements           ← award-poster cards + certification rail + optional publication card
    ResumeViewer/ResumeModal ← designed resume sheet, PDF viewer, download
    FinalCTA               ← TO BE CONTINUED… + Let's Build options and contact links
    CustomCursor, fx.tsx   ← cursor states, magnetic buttons, 3D tilt, text reveals, particles
  hooks/                   ← Lenis smooth scroll + scroll lock, media queries, watch progress
scripts/build-images.mjs   ← portrait/share-image pipeline (sharp)
```

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

## Accessibility and performance

- `prefers-reduced-motion` is respected: smooth scroll, the custom cursor, tilt, particles, grain and the pinned horizontal scroll turn off, and the opening jumps straight to its final frame.
- Hover effects only run on devices with a precise pointer. Touch devices get tap interactions and native swipe rails.
- The custom cursor appears only with a mouse or trackpad.
- Overlays close with Esc, and the highlight reel supports Space and the ← → keys. Let's Build supports keyboard navigation, Escape, outside-click and focus restore.
- Portraits are responsive WebP files. Overlays are code-split, and particles pause when they're off screen.

## Keyboard shortcuts

- **Opening:** Enter or Esc skips it.
- **Play Intro:** Space pauses, ← and → change slides, Esc closes.
- **Project, resume and Let's Build overlays:** Esc closes; Let's Build traps Tab focus and restores focus to its trigger.
