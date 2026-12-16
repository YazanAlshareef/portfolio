import type { CSSProperties } from "react";
import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import Crew from "@/components/Crew";
import FieldCanvas from "@/components/FieldCanvas";
import Gallery from "@/components/Gallery";
import HackerBackdrop from "@/components/HackerBackdrop";
import MouseStages from "@/components/MouseStages";
import FootballAnim from "@/components/FootballAnim";
import Motion from "@/components/Motion";
import FlowBg from "@/components/FlowBg";
import NetworkBg from "@/components/NetworkBg";
import WorldBg from "@/components/WorldBg";
import Nav from "@/components/Nav";
import {
  about,
  overviewIntro,
  experience,
  learning,
  next,
  overview,
  profile,
  projects,
  skills,
} from "@/data/site";
import { award, hobbies, volunteering } from "@/data/life";

/** Wraps each letter in a masked span so the CSS can rise them in one by one. */
function Letters({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span aria-hidden="true" className="rise-mask">
      {[...text].map((ch, i) => (
        <span
          key={i}
          className="rise"
          style={{ "--i": i + offset } as CSSProperties}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/** Splits text into words that Motion.tsx brightens one by one as you scroll. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className={`w ${className}`}>
      {w}{" "}
    </span>
  ));
}

export default function Home() {
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  // Projects with a real screenshot first, illustrated ones after.
  const slides = [
    ...projects.filter((p) => p.image),
    ...projects.filter((p) => !p.image),
  ];
  const demos = projects.filter((p) => p.demo).length;
  const allSkills = skills.map((s) => s.name);

  const links = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Resume", href: profile.resume },
  ].filter((l) => l.href);

  const nav = [
    { label: "About", href: "#about" },
    { label: "My Projects", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Design", href: "#design" },
    { label: "Life", href: "#life" },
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

      <FlowBg />
      <NetworkBg />
      <WorldBg />
      <Nav name={profile.name} items={nav} />

      <section
        id="top"
        aria-label="Introduction"
        className="relative isolate flex min-h-dvh flex-col overflow-hidden"
      >
        <div className="absolute inset-0 -z-10">
          <HackerBackdrop />
          <FieldCanvas />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgb(255_106_61/0.14),transparent_55%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="mx-auto grid w-full max-w-6xl flex-1 items-end gap-10 px-4 pt-28 pb-12 sm:px-6 lg:grid-cols-[1fr_auto]">
          <div>
            <h1 className="font-semibold leading-[0.86] tracking-[-0.045em] text-[clamp(3.6rem,12vw,10.5rem)]">
              <span className="sr-only">{profile.name}</span>
              <Letters text={first} />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
                <Letters text={last} offset={first.length} />
              </span>
            </h1>
            <nav
              aria-label="Profiles"
              className="fade-in mt-8 flex flex-wrap gap-3"
              style={{ "--d": "0.9s" } as CSSProperties}
            >
              <a
                href={profile.linkedin}
                data-magnetic
                className="btn btn-accent px-7 py-3.5 text-base"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <span className="ml-2 font-mono text-xs opacity-70">in/yazanalshareef</span>
              </a>
              <a
                href={profile.github}
                data-magnetic
                className="btn btn-accent px-7 py-3.5 text-base"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <span className="ml-2 font-mono text-xs opacity-70">YazanAlshareef</span>
              </a>
            </nav>
          </div>

          {/* The photo at its original 3:2 shape and full resolution, not cropped or resized. */}
          <div className="portrait-reveal relative aspect-3/2 w-full max-w-md overflow-hidden rounded-[1.25rem] border border-line lg:w-[26rem] xl:w-[30rem]">
            <Image
              src="/yazan.jpg"
              alt={`Portrait of ${profile.name}`}
              fill
              unoptimized
              preload
              sizes="30rem"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-6xl gap-8 border-t border-line px-4 py-8 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div className="fade-in" style={{ "--d": "1.1s" } as CSSProperties}>
            <p className="text-xl font-medium text-balance sm:text-2xl">
              {profile.headline}
            </p>
            <p className="mt-3 max-w-xl text-muted text-pretty">
              {profile.intro}
            </p>
          </div>
          <div
            className="fade-in flex flex-wrap gap-3 md:justify-end"
            style={{ "--d": "1.25s" } as CSSProperties}
          >
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                data-magnetic
                className="btn"
              >
                Email me
              </a>
            )}
            {profile.resume && (
              <a
                href={profile.resume}
                data-magnetic
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                Resume (PDF)
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="overflow-hidden py-3" aria-hidden="true">
        <div
          data-marquee
          className="-rotate-1 border-y border-line bg-accent py-4 text-background select-none"
        >
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {allSkills.map((s) => (
                  <span
                    key={s}
                    className="flex items-center text-2xl font-semibold tracking-tight sm:text-3xl"
                  >
                    <span className="px-6">{s}</span>
                    <span className="font-serif italic">✶</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <main id="main">
        <div className="relative">
          <div
            aria-hidden="true"
            className="about-detail pointer-events-none absolute inset-0"
          />
          <section
            aria-labelledby="about"
            data-zone="about"
            className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6"
          >
            <p
              id="about"
              className="font-mono text-xs tracking-widest text-muted uppercase"
            >
              About me
            </p>
            <p
              data-words
              className="mt-8 max-w-5xl text-3xl leading-[1.15] font-medium tracking-tight text-balance sm:text-5xl"
            >
              <Words text={about.summary[0]} />
            </p>

            <div className="mt-20 grid gap-12 md:grid-cols-[1fr_1.3fr]">
              <dl className="grid grid-cols-3 gap-6 self-start">
                <div>
                  <dt data-words className="text-sm text-muted">
                    <Words text="Projects" />
                  </dt>
                  <dd
                    data-count
                    className="mt-1 text-5xl font-semibold tabular-nums sm:text-6xl"
                  >
                    {projects.length}
                  </dd>
                </div>
                <div>
                  <dt data-words className="text-sm text-muted">
                    <Words text="Live demos" />
                  </dt>
                  <dd
                    data-count
                    className="mt-1 text-5xl font-semibold tabular-nums sm:text-6xl"
                  >
                    {demos}
                  </dd>
                </div>
                <div>
                  <dt data-words className="text-sm text-muted">
                    <Words text="Graduating" />
                  </dt>
                  <dd
                    data-fade
                    className="mt-1 text-5xl font-semibold tabular-nums sm:text-6xl"
                  >
                    2027
                  </dd>
                </div>
              </dl>
              <div className="space-y-6 text-lg leading-relaxed text-pretty">
                {about.summary.slice(1).map((p) => (
                  <p key={p} data-words>
                    <Words text={p} />
                  </p>
                ))}
                <dl className="grid gap-5 pt-4 sm:grid-cols-3">
                  {about.facts.map((f) => (
                    <div
                      key={f.label}
                      data-fade
                      className="border-t border-line pt-3"
                    >
                      <dt className="text-sm text-muted">{f.label}</dt>
                      <dd className="mt-1 text-base">{f.value}</dd>
                      {f.value2 && <dd className="text-base">{f.value2}</dd>}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        </div>

        <Gallery slides={slides} />

        <section
          aria-labelledby="overview"
          data-zone="net"
          className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-6"
        >
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            All projects together
          </p>
          <h2
            id="overview"
            data-words
            className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            <Words text="Case studies, not demos" />
          </h2>
          <p data-words className="mt-6 max-w-3xl text-lg text-muted">
            <Words text={overviewIntro} />
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {overview.map((o) => (
              <div
                key={o.ability}
                data-fade
                className="border-t border-line pt-4"
              >
                <dt className="text-xl font-semibold text-accent">
                  {o.ability}
                </dt>
                <dd className="mt-1">{o.value}</dd>
                <dd className="mt-1 font-mono text-xs text-muted">{o.proof}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="skills"
          data-zone="net"
          className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-6"
        >
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Skills
          </p>
          <h2
            id="skills"
            data-words
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            <Words text="Skills I can show, and what they let me do" />
          </h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {skills.map((s) => (
              <div key={s.name} data-fade className="border-t border-line pt-4">
                <dt className="text-xl font-semibold">{s.name}</dt>
                <dd className="mt-1">{s.enables}</dd>
                <dd className="mt-1 text-sm text-muted">Used in: {s.used}</dd>
              </div>
            ))}
          </dl>
          <div
            data-fade
            className="mt-12 rounded-xl border border-dashed border-line p-5"
          >
            <p className="font-mono text-xs tracking-widest text-muted uppercase">
              Next on my list, not claimed yet
            </p>
            <p className="mt-2 text-muted">
              Job ads for AI, data and fintech roles often ask for these, and I
              have not built a project with them yet: {learning.join(", ")}.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="experience"
          data-zone="net"
          className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-6"
        >
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Experience
          </p>
          <h2
            id="experience"
            data-words
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            <Words text="Work with numbers attached" />
          </h2>
          <ol className="mt-10 space-y-10">
            {experience.map((j) => (
              <li
                key={j.role + j.org}
                data-fade
                className="grid gap-4 border-t border-line pt-5 md:grid-cols-[1fr_2fr]"
              >
                <div>
                  <h3 className="text-xl font-semibold">{j.role}</h3>
                  <p className="text-muted">{j.org}</p>
                  {j.when && (
                    <p className="mt-1 font-mono text-xs text-muted">{j.when}</p>
                  )}
                </div>
                <div>
                  <ul className="space-y-2">
                    {j.facts.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  {j.photos && (
                    <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                      {j.photos.map((p) => (
                        <li key={p.src}>
                          <figure>
                            <Image
                              src={p.src}
                              alt={p.alt}
                              width={p.w}
                              height={p.h}
                              sizes="(min-width:1024px) 14vw, 45vw"
                              className="aspect-[4/5] w-full rounded-lg object-cover"
                            />
                            <figcaption className="mt-1 text-xs text-muted">
                              {p.caption}
                            </figcaption>
                          </figure>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="design"
          data-zone="net"
          className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-6"
        >
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            University product design project
          </p>
          <h2
            id="design"
            data-words
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            <Words text="Designing a full-hand mouse" />
          </h2>
          <p className="mt-4 max-w-prose text-muted">
            For a university course I designed a new tech product: a mouse built
            around the whole hand, shaped like a game controller grip. Each
            finger rests in its own channel with three buttons at the fingertip
            (left, right and below), the thumb has a stick like the ones on a
            PlayStation controller, and the index finger has a scroll wheel.
            Here is how it went from sketches to a clay model to the painted
            final model.
          </p>
          <div className="mt-8" data-fade>
            <MouseStages />
          </div>
        </section>

        <section
          aria-labelledby="life"
          data-zone="net"
          className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-6"
        >
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Outside work
          </p>
          <h2
            id="life"
            data-words
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            <Words text="Volunteering, football and good company" />
          </h2>

          <h3 className="mt-12 text-xl font-semibold">Volunteering</h3>
          <ul className="mt-4 grid gap-5 md:grid-cols-2">
            {volunteering.map((v) => (
              <li
                key={v.role + v.place}
                data-fade
                className="overflow-hidden rounded-2xl border border-line bg-black/20"
              >
                {v.photo && (
                  <Image
                    src={v.photo.src}
                    alt={v.photo.alt}
                    width={v.photo.w}
                    height={v.photo.h}
                    sizes="(min-width:768px) 45vw, 95vw"
                    className="aspect-[16/10] w-full object-cover"
                  />
                )}
                <div className="p-4">
                  <p className="font-semibold">
                    {v.role}, {v.place}
                  </p>
                  {v.line && <p className="mt-1 text-muted">{v.line}</p>}
                  {v.photo && v.photo.caption !== v.line && (
                    <p className="mt-2 text-xs text-muted">{v.photo.caption}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-xl font-semibold">Hobbies and community</h3>
          <div className="mt-4">
            <FootballAnim />
          </div>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {hobbies.map((h) => (
              <li
                key={h.title}
                data-fade
                className="overflow-hidden rounded-2xl border border-line bg-black/20"
              >
                <Image
                  src={h.photo.src}
                  alt={h.photo.alt}
                  width={h.photo.w}
                  height={h.photo.h}
                  sizes="(min-width:768px) 45vw, 95vw"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-semibold">{h.title}</p>
                  <p className="mt-1 text-muted">{h.line}</p>
                </div>
              </li>
            ))}
          </ul>

          <p
            data-fade
            className="mt-10 inline-block rounded-xl border border-line px-5 py-3"
          >
            <span className="font-mono text-xs tracking-widest text-muted uppercase">
              Award
            </span>
            <br />
            <span className="text-lg font-semibold">
              {award.title}, {award.when}
            </span>
          </p>
        </section>

        <section
          aria-labelledby="next"
          data-zone="net"
          className="mx-auto w-full max-w-6xl px-4 pb-32 sm:px-6"
        >
          <h2
            id="next"
            data-words
            className="font-mono text-xs tracking-widest text-muted uppercase"
          >
            <Words text="Building next" />
          </h2>
          {next.map((p) => (
            <div
              key={p.title}
              data-fade
              className="mt-6 max-w-xl rounded-xl border border-dashed border-line p-5"
            >
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-muted">{p.summary}</p>
              <p className="mt-3 font-mono text-xs text-muted">
                {p.stack.join(" · ")}
              </p>
            </div>
          ))}
        </section>

        <section
          aria-labelledby="contact"
          data-zone="world"
          className="relative overflow-hidden border-t border-line px-4 py-32 sm:px-6"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgb(255_106_61/0.22),transparent_60%)]" />
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 flex flex-col items-center gap-3">
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                These are my characters
              </p>
              <Crew />
            </div>
            <p className="font-mono text-xs tracking-widest text-muted uppercase">
              Get in touch
            </p>
            <h2
              id="contact"
              data-words
              className="mt-6 font-semibold leading-[0.95] tracking-[-0.04em] text-[clamp(3rem,10vw,8.5rem)]"
            >
              <Words text="Open to" />
              <Words
                text="internships,"
                className="font-serif font-normal italic text-accent"
              />
              <br />
              <Words text="entry-level roles and jobs." />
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
                <a
                  key={l.label}
                  href={l.href}
                  className="btn text-sm"
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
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
