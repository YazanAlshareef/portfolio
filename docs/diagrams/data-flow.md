# Data flow

How data in `site.ts` becomes the rendered sections.

```mermaid
sequenceDiagram
  participant B as Browser
  participant H as Home (page.tsx)
  participant FS as node:fs
  participant S as site.ts
  participant C as CleanTable

  B->>H: request /
  H->>FS: existsSync(public/yazan.jpg)
  FS-->>H: hasPhoto
  H->>S: read profile, about, alsoBuilt, next, projects, skills
  Note over H: build initials from profile.name
  Note over H: build links list, drop entries with no href
  Note over H: map statusLabel[p.status] for each project
  H-->>B: HTML for header and sections
  B->>C: hydrate (client component)
  loop every 650 ms (0 ms if reduced motion)
    C->>C: setDone(d + 1) until all rows are clean
  end
  B->>C: click Replay
  C->>C: setDone(0), setRun(n + 1), restart interval
```

Sources: [page.tsx](../../src/app/page.tsx), [site.ts](../../src/data/site.ts), [CleanTable.tsx](../../src/components/CleanTable.tsx).

# Project data to card

How one `Project` entry controls what a card shows.

```mermaid
flowchart TD
  p["Project from projects[]"] --> title["title: h3"]
  p --> status["status: statusLabel<br/>live, building, done, planned"]
  p --> summary["summary: paragraph"]
  p --> stack["stack: list of tags"]
  p --> repo{"repo or demo set?"}
  repo -->|no| none["no link row"]
  repo -->|demo| demo["Live demo link"]
  repo -->|repo| code["Code link"]
```

Sources: [page.tsx](../../src/app/page.tsx), [site.ts](../../src/data/site.ts) (`Project` type).
