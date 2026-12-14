# Portfolio

My personal site: who I am, what I'm studying, and the projects I've built, with links to each repo and live demo.

Live: https://portfolio-yazanalshareef.vercel.app

## Stack

- Next.js 16 (App Router) and React 19
- Tailwind CSS 4
- GSAP with ScrollTrigger (scroll animations) and Lenis (smooth scrolling)
- TypeScript
- Deployed on Vercel. Every push to `main` deploys; other branches get a preview.

## Run it locally

Needs Node.js 22 or newer.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things are

| What | File |
|---|---|
| All site content (profile, about, projects, skills) | `src/data/site.ts` |
| The page | `src/app/page.tsx` |
| Fonts and metadata | `src/app/layout.tsx` (Bricolage Grotesque, Geist Mono via `next/font/google`) |
| Hero background (pixel-art game characters that scatter from the cursor) | `src/components/FieldCanvas.tsx` |
| Projects strip (sideways, cut off at the "M" of My Projects) | `src/components/Gallery.tsx` |
| Per-project full-page background and burst between projects | `src/components/ProjectScene.tsx` |
| Mouse-reactive network background below the hero | `src/components/NetworkBg.tsx` |
| BlindSpot car/sun/crash loop | `src/components/GlareLoop.tsx` |
| Y-A-Z-A-N crew | `src/components/Crew.tsx` |
| About background (flowing ribbons) | `src/components/FlowBg.tsx` |
| Crew and footer background (flying between worlds) | `src/components/WorldBg.tsx` |
| University mouse project (4 stages, SVG art) | `src/components/MouseStages.tsx`, `MouseArt.tsx` |
| Football strip in Hobbies | `src/components/FootballAnim.tsx` |
| Photos and captions (location data removed) | `src/data/life.ts`, `public/life`, `public/mouse` |
| Per-project colours | `src/data/palette.ts` |
| Project list with hover previews | `src/components/ProjectIndex.tsx` |
| Scroll animations, smooth scroll, magnetic buttons | `src/components/Motion.tsx` |
| Top bar that hides while scrolling down | `src/components/Nav.tsx` |
| Four original animated SVG characters (contact section) | `src/components/Crew.tsx` |
| Project screenshots | `public/work/` |
| Styles, intro shutter, marquee | `src/app/globals.css` |

To add or change a project, edit the `projects` list in `src/data/site.ts`. A `demo` link only shows when it is set. A project with an `image` (a screenshot in `public/work/`) also gets a slide in the gallery; its `built` and `tools` lists are shown on that slide.

## Motion

The page is server-rendered and fully readable without JavaScript. All motion is added on top:

- With "reduce motion" turned on in the OS, there is no intro, no smooth scroll and no scroll-linked fades. The characters in the hero are drawn once and do not move.
- The projects strip glides sideways with the wheel only while the pointer is between the "M" of My Projects and the right edge of the arrow buttons, snaps to the nearest card, and hands the wheel back to the page at either end and everywhere outside that zone. Projects are ordered by complexity (see `RANK` in `src/data/site.ts`).
- The hero canvas pauses when it is off screen or the tab is hidden.

## CI

GitHub Actions runs `npm run lint` and `npm run build` on pushes to `main` and on pull requests.

## Diagrams

- [Components and page sections](docs/diagrams/components.md)
- [Data flow](docs/diagrams/data-flow.md)
