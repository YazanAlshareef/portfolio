"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Project } from "@/data/site";

type Slide = Project & { image: NonNullable<Project["image"]> };

/**
 * Screenshot slideshow. On wide screens with motion allowed, Motion.tsx pins
 * the section and drives the track with vertical scroll. Otherwise the track
 * is a native horizontal carousel with scroll snapping.
 */
export default function Gallery({ slides }: { slides: Slide[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  const go = (dir: number) => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    if (s.classList.contains("is-pinned")) {
      s.dispatchEvent(new CustomEvent("gallery-go", { detail: dir }));
      return;
    }
    const slide = t.firstElementChild as HTMLElement | null;
    const step = slide ? slide.offsetWidth + parseFloat(getComputedStyle(t).columnGap || "0") : t.clientWidth;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const t = track.current;
    if (!t || !counter.current || section.current?.classList.contains("is-pinned")) return;
    const max = t.scrollWidth - t.clientWidth;
    const progress = max > 0 ? t.scrollLeft / max : 0;
    section.current?.style.setProperty("--progress", String(progress));
    const idx = Math.round(progress * (slides.length - 1));
    counter.current.textContent = String(idx + 1).padStart(2, "0");
  };

  return (
    <section
      ref={section}
      data-gallery
      aria-labelledby="work"
      aria-roledescription="carousel"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden py-16"
    >
      <div className="mx-auto mb-8 flex w-full max-w-6xl items-end justify-between gap-6 px-4 sm:px-6">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">Selected work</p>
          <h2 id="work" className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            Things I <span className="font-serif font-normal italic text-accent">shipped</span>
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <p className="font-mono text-sm text-muted" aria-hidden="true">
            <span ref={counter} data-counter className="text-foreground">
              01
            </span>{" "}
            / {String(slides.length).padStart(2, "0")}
          </p>
          <button type="button" className="btn !p-3" aria-label="Previous project" onClick={() => go(-1)}>
            <Arrow className="rotate-180" />
          </button>
          <button type="button" className="btn !p-3" aria-label="Next project" onClick={() => go(1)}>
            <Arrow />
          </button>
        </div>
      </div>

      <div ref={track} className="gallery-track" onScroll={onScroll}>
        {slides.map((p, i) => (
          <article
            key={p.title}
            data-slide
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${p.title}`}
            className="group w-[86vw] shrink-0 sm:w-[70vw] lg:w-[58vw]"
          >
            <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                sizes="(min-width: 1024px) 58vw, (min-width: 640px) 70vw, 86vw"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="slats" aria-hidden="true">
                {Array.from({ length: 6 }, (_, k) => (
                  <span key={k} />
                ))}
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-background/80 px-3 py-1 font-mono text-xs backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
                <p className="mt-1 text-muted">{p.tagline}</p>
              </div>
              <div className="flex gap-2">
                {p.demo && (
                  <a href={p.demo} className="btn btn-accent text-sm" target="_blank" rel="noreferrer">
                    Live demo <Arrow className="-rotate-45" />
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} className="btn text-sm" target="_blank" rel="noreferrer">
                    Code
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 h-px w-full max-w-6xl bg-line px-4 sm:px-6" aria-hidden="true">
        <div className="h-px origin-left bg-accent" style={{ transform: "scaleX(var(--progress, 0))" }} />
      </div>
    </section>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}
