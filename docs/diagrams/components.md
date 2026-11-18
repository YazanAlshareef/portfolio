# Component diagram

Pages, components and data modules, and what imports what.

```mermaid
flowchart LR
  subgraph app["src/app"]
    layout["layout.tsx<br/>RootLayout, metadata, fonts"]
    page["page.tsx<br/>Home (server component)"]
    css["globals.css"]
  end
  subgraph comp["src/components"]
    table["CleanTable.tsx<br/>client component"]
  end
  subgraph data["src/data"]
    site["site.ts<br/>profile, about, projects,<br/>alsoBuilt, next, skills"]
  end
  pub["public/yazan.jpg"]
  fonts["next/font/google<br/>Bricolage_Grotesque, Geist_Mono"]

  layout -->|imports| css
  layout -->|loads| fonts
  layout -->|renders children| page
  page -->|imports| table
  page -->|imports| site
  page -.->|fs.existsSync| pub
```

Sources: [layout.tsx](../../src/app/layout.tsx), [page.tsx](../../src/app/page.tsx), [globals.css](../../src/app/globals.css), [CleanTable.tsx](../../src/components/CleanTable.tsx), [site.ts](../../src/data/site.ts).

# Home page sections

The sections `Home` renders, in order, and the data each one reads.

```mermaid
flowchart TB
  home["Home in page.tsx"]
  home --> header["header: name, headline, intro,<br/>profile links, CleanTable"]
  home --> main["main"]
  home --> footer["footer: static text"]
  main --> about["about"]
  main --> projects["projects"]
  main --> also["also"]
  main --> next["next"]
  main --> skills["skills"]
  main --> contact["contact"]

  profile[("profile")] --> header
  profile --> about
  profile --> contact
  aboutd[("about")] --> about
  projectsd[("projects")] --> projects
  alsod[("alsoBuilt")] --> also
  nextd[("next")] --> next
  skillsd[("skills")] --> skills
```

Sources: [page.tsx](../../src/app/page.tsx), [site.ts](../../src/data/site.ts).
