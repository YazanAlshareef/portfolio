# Portfolio

My personal site: who I am, what I'm studying, and the projects I've built, with links to each repo and live demo.

Live: https://portfolio-yazanalshareef.vercel.app

## Stack

- Next.js 16 (App Router) and React 19
- Tailwind CSS 4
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
| Styles | `src/app/globals.css` |

To add or change a project, edit the `projects` list in `src/data/site.ts`. A `demo` link only shows when it is set.

## CI

GitHub Actions runs `npm run lint` and `npm run build` on pushes to `main` and on pull requests.

## Diagrams

- [Components and page sections](docs/diagrams/components.md)
- [Data flow](docs/diagrams/data-flow.md)
