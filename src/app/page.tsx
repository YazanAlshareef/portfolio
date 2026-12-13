import type { CSSProperties } from "react";
import Image from "next/image";
import CleanTable from "@/components/CleanTable";
import Clock from "@/components/Clock";
import CopyEmail from "@/components/CopyEmail";
import FieldCanvas from "@/components/FieldCanvas";
import Gallery from "@/components/Gallery";
import Motion from "@/components/Motion";
import ProjectIndex from "@/components/ProjectIndex";
import { about, alsoBuilt, next, profile, projects, skills } from "@/data/site";

/** Wraps each letter in a masked span so the CSS can rise them in one by one. */
function Letters({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span aria-hidden="true" className="rise-mask">
      {[...text].map((ch, i) => (
        <span key={i} className="rise" style={{ "--i": i + offset } as CSSProperties}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/** Splits a sentence into words that Motion.tsx brightens as you scroll. */
function Words({ text }: { text: string }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className="w">
      {w}{" "}
    </span>
  ));
}

export default function Home() {
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  const slides = projects.filter((p): p is typeof p & { image: NonNullable<typeof p.image> } => Boolean(p.image));
  const demos = projects.filter((p) => p.demo).length;
  const allSkills = skills.flatMap((s) => s.items);

  const links = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Resume", href: profile.resume },
  ].filter((l) => l.href);

  const nav = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Index", href: "#index" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Motion />
      <div className="grain" aria-hidden="true" />
      <div className="shutter" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties} />
        ))}
      </div>

      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 text-sm text-white sm:px-6"
        >
          <a href="#top" className="font-semibold tracking-tight" aria-label={`${profile.name}, back to top`}>
            {first.toLowerCase()}
            <span className="font-serif text-lg italic">.</span>
          </a>
          <ul className="flex items-center gap-5 sm:gap-8">
            {nav.map((n) => (
              <li key={n.href} className="hidden sm:block">
                <a href={n.href} className="draw">
                  {n.label}
                </a>
              </li>
            ))}
            <li className="font-mono text-xs opacity-80">
              ADL <Clock />
            </li>
          </ul>
        </nav>
      </header>

      <section id="top" aria-label="Introduction" className="relative isolate flex min-h-dvh flex-col overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <FieldCanvas />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgb(255_106_61/0.14),transparent_55%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="mx-auto grid w-full max-w-6xl flex-1 items-end gap-10 px-4 pt-28 pb-12 sm:px-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="fade-in font-mono text-xs tracking-widest text-muted uppercase" style={{ "--d": "0.5s" } as CSSProperties}>
              {profile.location} · Portfolio
            </p>
            <h1 className="mt-6 font-semibold leading-[0.86] tracking-[-0.045em] text-[clamp(3.6rem,13vw,11.5rem)]">
              <span className="sr-only">{profile.name}</span>
              <Letters text={first} />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
                <Letters text={last} offset={first.length} />
              </span>
            </h1>
          </div>

          <div className="portrait-reveal relative order-first aspect-3/4 w-36 overflow-hidden rounded-[1.25rem] sm:w-48 lg:order-none lg:w-64 xl:w-72">
            <div data-parallax="14" className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src="/yazan.jpg"
                alt={`Portrait of ${profile.name}`}
                fill
                preload
                sizes="18rem"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-6xl gap-8 border-t border-line px-4 py-8 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div className="fade-in" style={{ "--d": "1.1s" } as CSSProperties}>
            <p className="text-xl font-medium text-balance sm:text-2xl">{profile.headline}</p>
            <p className="mt-3 max-w-xl text-muted text-pretty">{profile.intro}</p>
          </div>
          <div className="fade-in flex flex-wrap gap-3 md:justify-end" style={{ "--d": "1.25s" } as CSSProperties}>
            <a href="#work" data-magnetic className="btn btn-accent">
              See my work
            </a>
            {profile.email && (
              <a href={`mailto:${profile.email}`} data-magnetic className="btn">
                Email me
              </a>
            )}
          </div>
        </div>
      </section>

      <div
        data-marquee
        aria-hidden="true"
        className="-rotate-1 border-y border-line bg-accent py-4 text-background select-none"
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {allSkills.map((s) => (
                <span key={s} className="flex items-center text-2xl font-semibold tracking-tight sm:text-3xl">
                  <span className="px-6">{s}</span>
                  <span className="font-serif italic">✶</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main id="main">
        <section aria-labelledby="about" className="mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6">
          <p id="about" className="font-mono text-xs tracking-widest text-muted uppercase">
            About me
          </p>
          <p data-words className="mt-8 max-w-5xl text-3xl leading-[1.15] font-medium tracking-tight text-balance sm:text-5xl">
            <Words text={about.summary[0]} />
          </p>

          <div className="mt-20 grid gap-12 md:grid-cols-[1fr_1.3fr]">
            <dl data-reveal="children" className="grid grid-cols-3 gap-6 self-start">
              <div>
                <dt className="text-sm text-muted">Projects</dt>
                <dd data-count className="mt-1 text-5xl font-semibold tabular-nums sm:text-6xl">
                  {projects.length}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Live demos</dt>
                <dd data-count className="mt-1 text-5xl font-semibold tabular-nums sm:text-6xl">
                  {demos}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Graduating</dt>
                <dd className="mt-1 text-5xl font-semibold tabular-nums sm:text-6xl">
                  2027
                </dd>
              </div>
            </dl>
            <div data-reveal="children" className="space-y-5 text-lg leading-relaxed text-muted text-pretty">
              {about.summary.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
              <dl className="grid gap-4 pt-4 sm:grid-cols-3">
                {about.facts.map((f) => (
                  <div key={f.label} className="border-t border-line pt-3">
                    <dt className="text-sm">{f.label}</dt>
                    <dd className="mt-1 text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="demo"
          className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.1fr]"
        >
          <div data-reveal="children">
            <p className="font-mono text-xs tracking-widest text-muted uppercase">What I like doing</p>
            <h2 id="demo" className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
              Messy in, <span className="font-serif font-normal italic text-clean">clean</span> out.
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              Trimming, fixing typos, turning &ldquo;950 AUD&rdquo; into 950.00. Data cleaning is the work I like
              most, so here it is running live.
            </p>
          </div>
          <div data-reveal>
            <CleanTable />
          </div>
        </section>

        <Gallery slides={slides} />

        <section aria-labelledby="index" className="mx-auto w-full max-w-6xl px-4 py-32 sm:px-6">
          <div data-reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2 id="index" className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Every <span className="font-serif font-normal italic text-accent">project</span>
            </h2>
            <p className="max-w-sm text-muted">
              All {projects.length}, with what each one does and what is still untested.
            </p>
          </div>
          <ProjectIndex projects={projects} />
        </section>

        <section aria-label="Also built, next, and skills" className="mx-auto grid w-full max-w-6xl gap-16 px-4 pb-32 sm:px-6 lg:grid-cols-3">
          <div data-reveal="children">
            <h2 className="font-mono text-xs tracking-widest text-muted uppercase">Also built</h2>
            {alsoBuilt.map((a) => (
              <div key={a.title} className="mt-6 border-t border-line pt-4">
                <h3 className="text-xl font-semibold">{a.title}</h3>
                <p className="mt-1 text-muted">{a.note}</p>
              </div>
            ))}
          </div>
          <div data-reveal="children">
            <h2 className="font-mono text-xs tracking-widest text-muted uppercase">Building next</h2>
            {next.map((p) => (
              <div key={p.title} className="mt-6 rounded-xl border border-dashed border-line p-5">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted">{p.summary}</p>
                <p className="mt-3 font-mono text-xs text-muted">{p.stack.join(" · ")}</p>
              </div>
            ))}
          </div>
          <div data-reveal="children">
            <h2 className="font-mono text-xs tracking-widest text-muted uppercase">Skills</h2>
            <dl>
              {skills.map((s) => (
                <div key={s.group} className="mt-6 border-t border-line pt-4">
                  <dt className="text-xl font-semibold text-accent">{s.group}</dt>
                  <dd className="mt-1 text-muted">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          aria-labelledby="contact"
          className="relative overflow-hidden border-t border-line px-4 py-32 sm:px-6"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgb(255_106_61/0.22),transparent_60%)]" />
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs tracking-widest text-muted uppercase">Get in touch</p>
            <h2
              id="contact"
              data-reveal
              className="mt-6 font-semibold leading-[0.9] tracking-[-0.04em] text-[clamp(3rem,10vw,8.5rem)]"
            >
              Looking for an
              <br />
              <span className="font-serif font-normal italic text-accent">AI or data</span> internship.
            </h2>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              {profile.email && (
                <>
                  <a
                    href={`mailto:${profile.email}`}
                    data-magnetic
                    className="btn btn-accent px-8 py-5 text-lg"
                  >
                    {profile.email}
                  </a>
                  <CopyEmail email={profile.email} />
                </>
              )}
              {links.map((l) => (
                <a key={l.label} href={l.href} className="btn text-sm" target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
            </div>
            {profile.email && <p className="mt-6 text-muted">Email me and I will reply.</p>}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-6 font-mono text-xs text-muted sm:px-6">
        <span>
          {profile.name} · {profile.location}
        </span>
        <span>Built with Next.js, GSAP and Lenis. Deployed on Vercel.</span>
        <a href="#top" className="draw">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
