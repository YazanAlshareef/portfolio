"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/site";

type Slide = Project & { image: NonNullable<Project["image"]> };

/**
 * Screenshot slideshow in its own scroll box. The page scrolls up and down
 * as normal. The wheel moves the box sideways only while the pointer is over
 * it, and hands control back to the page once the box reaches either end.
 * Buttons, arrow keys, trackpad swipes and touch swipes all work too.
 */
export default function Gallery({ slides }: { slides: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  // Wheel over the box scrolls it sideways until it runs out of room.
  useEffect(() => {
    const el = track.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let idle: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = el.scrollWidth - el.clientWidth;
      const canMove = e.deltaY > 0 ? el.scrollLeft < max - 1 : el.scrollLeft > 1;
      if (!canMove) return;
      e.preventDefault();
      e.stopPropagation(); // keeps the page's smooth scroll from also moving
      // Snapping would pull small wheel steps back to the previous card, so
      // switch it off while the wheel is moving and let it settle afterwards.
      el.style.scrollSnapType = "none";
      el.scrollLeft += e.deltaY;
      clearTimeout(idle);
      idle = setTimeout(() => (el.style.scrollSnapType = ""), 140);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(idle);
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Each slide's shutter opens the first time it is mostly in view.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            io.unobserve(entry.target);
          }
        }
      },
      { root: el, threshold: 0.5 },
    );
    el.querySelectorAll("[data-slide]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (dir: number) => {
    const t = track.current;
    const first = t?.firstElementChild as HTMLElement | null;
    if (!t || !first) return;
    const gap = parseFloat(getComputedStyle(t).columnGap || "0");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: reduced ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const progress = max > 0 ? t.scrollLeft / max : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    if (counter.current) {
      counter.current.textContent = String(Math.round(progress * (slides.length - 1)) + 1).padStart(2, "0");
    }
  };

  return (
    <section aria-labelledby="work" className="mx-auto w-full max-w-6xl px-4 py-28 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">Selected work</p>
          <h2 id="work" data-words className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            <span className="w">Things </span>
            <span className="w">I </span>
            <span className="w font-serif font-normal italic text-accent">shipped</span>
          </h2>
          <p data-words className="mt-4 max-w-xl text-muted">
            {"Eight projects, each with a screenshot, what it does, what I built and the tools behind it. Scroll sideways inside the box, or use the arrows."
              .split(" ")
              .map((w, i) => (
                <span key={i} className="w">
                  {w}{" "}
                </span>
              ))}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <p className="font-mono text-sm text-muted" aria-hidden="true">
            <span ref={counter} className="text-foreground">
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

      <div className="rounded-3xl border border-line bg-surface/60 p-3 sm:p-5">
        <div
          ref={track}
          onScroll={onScroll}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Project slideshow. Use the left and right arrow keys to move between projects."
          className="gallery-track"
        >
          {slides.map((p, i) => (
            <article
              key={p.title}
              data-slide
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${p.title}`}
              className="group grid w-[84vw] shrink-0 overflow-hidden rounded-2xl border border-line bg-background sm:w-[min(62rem,78vw)] md:grid-cols-[1.3fr_1fr]"
            >
              <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-surface p-4 sm:p-6">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  quality={90}
                  sizes="(min-width: 768px) 40rem, 84vw"
                  className="h-auto w-full rounded-lg border border-line shadow-2xl shadow-black/50 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="slats" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, k) => (
                    <span key={k} style={{ animationDelay: `${k * 70}ms` }} />
                  ))}
                </div>
                <span className="absolute top-4 left-4 rounded-full bg-background/85 px-3 py-1 font-mono text-xs backdrop-blur">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-col gap-5 p-6 sm:p-8">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
                  <p className="mt-3 text-muted text-pretty">{p.summary}</p>
                </div>

                {p.built && (
                  <div>
                    <p className="font-mono text-xs tracking-widest text-muted uppercase">What I built</p>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed">
                      {p.built.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <ul aria-label="Tools used" className="flex flex-wrap gap-1.5">
                  {(p.tools ?? p.stack).map((t) => (
                    <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px]">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-1">
                  {p.demo && (
                    <a href={p.demo} className="btn btn-accent text-sm" target="_blank" rel="noreferrer">
                      Live demo <Arrow className="-rotate-45" />
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} className="btn text-sm" target="_blank" rel="noreferrer">
                      View code on GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-1 mt-4 h-px bg-line" aria-hidden="true">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-accent" />
        </div>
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
