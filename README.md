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
| Animated table | `src/components/CleanTable.tsx` |
| Hero background (interactive dot field) | `src/components/FieldCanvas.tsx` |
| Screenshot slideshow | `src/components/Gallery.tsx` |
| Project list with hover previews | `src/components/ProjectIndex.tsx` |
| Scroll animations, smooth scroll, magnetic buttons | `src/components/Motion.tsx` |
| Project screenshots | `public/work/` |
| Styles, intro shutter, marquee | `src/app/globals.css` |

To add or change a project, edit the `projects` list in `src/data/site.ts`. A `demo` link only shows when it is set. A project with an `image` (a screenshot in `public/work/`) also gets a slide in the gallery.

## Motion

The page is server-rendered and fully readable without JavaScript. All motion is added on top:

- With "reduce motion" turned on in the OS, there is no intro, no smooth scroll and no pinning. The gallery becomes a swipe carousel.
- On screens narrower than 768px the gallery is a swipe carousel too.
- The hero canvas pauses when it is off screen or the tab is hidden.

## CI

GitHub Actions runs `npm run lint` and `npm run build` on pushes to `main` and on pull requests.

## Diagrams

- [Components and page sections](docs/diagrams/components.md)
- [Data flow](docs/diagrams/data-flow.md)
