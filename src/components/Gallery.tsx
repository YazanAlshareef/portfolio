"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/site";

type Slide = Project;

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
      const canMove =
        e.deltaY > 0 ? el.scrollLeft < max - 1 : el.scrollLeft > 1;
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
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    t.scrollBy({
      left: dir * (first.offsetWidth + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const progress = max > 0 ? t.scrollLeft / max : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    if (counter.current) {
      counter.current.textContent = String(
        Math.round(progress * (slides.length - 1)) + 1,
      ).padStart(2, "0");
    }
  };

  return (
    <section aria-labelledby="work" className="w-full py-28">
      <div className="mx-auto mb-10 flex w-full max-w-6xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Work
          </p>
          <h2
            id="work"
            data-words
            className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            <span className="w">My </span>
            <span className="w font-serif font-normal italic text-accent">
              Projects
            </span>
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <p className="font-mono text-sm text-muted" aria-hidden="true">
            <span ref={counter} className="text-foreground">
              01
            </span>{" "}
            / {String(slides.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            className="btn !p-3"
            aria-label="Previous project"
            onClick={() => go(-1)}
          >
            <Arrow className="rotate-180" />
          </button>
          <button
            type="button"
            className="btn !p-3"
            aria-label="Next project"
            onClick={() => go(1)}
          >
            <Arrow />
          </button>
        </div>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects. Use the left and right arrow keys to move between projects."
        className="gallery-track"
      >
        {slides.map((p, i) => (
          <article
            key={p.title}
            data-slide
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${p.title}`}
            className="group flex w-[88vw] shrink-0 flex-col gap-6 sm:w-[min(58rem,80vw)]"
          >
            <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-line bg-surface">
              {p.image ? (
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  quality={90}
                  sizes="(min-width: 640px) 58rem, 88vw"
                  className="absolute inset-0 size-full object-contain p-3 transition-transform duration-700 group-hover:scale-[1.02] sm:p-5"
                />
              ) : (
                <Cover kind={p.cover ?? "web"} title={p.title} />
              )}
              <div className="slats" aria-hidden="true">
                {Array.from({ length: 6 }, (_, k) => (
                  <span key={k} style={{ animationDelay: `${k * 70}ms` }} />
                ))}
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-background/85 px-3 py-1 font-mono text-xs backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
              {!p.image && (
                <span className="absolute right-4 bottom-4 rounded-full bg-background/85 px-3 py-1 font-mono text-[11px] text-muted backdrop-blur">
                  Illustration, not a screenshot
                </span>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-muted text-pretty">{p.summary}</p>
              </div>
              {p.built && (
                <div>
                  <p className="font-mono text-xs tracking-widest text-muted uppercase">
                    What I built
                  </p>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed">
                    {p.built.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <ul aria-label="Tools used" className="flex flex-wrap gap-1.5">
              {(p.tools ?? p.stack).map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px]"
                >
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2">
              {p.demo && (
                <a
                  href={p.demo}
                  className="btn btn-accent text-sm"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo <Arrow className="-rotate-45" />
                </a>
              )}
              {p.privateCode && !p.repo && (
                <span className="font-mono text-xs text-muted">
                  University work, code is not public.
                </span>
              )}
              {p.repo && (
                <a
                  href={p.repo}
                  className="btn text-sm"
                  target="_blank"
                  rel="noreferrer"
                >
                  View code on GitHub
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-8 h-px max-w-6xl bg-line" aria-hidden="true">
        <div ref={bar} className="h-px origin-left scale-x-0 bg-accent" />
      </div>
    </section>
  );
}

/** Original line art used when a project has no real screenshot. Labelled as an illustration on the card. */
function Cover({
  kind,
  title,
}: {
  kind: "web" | "ml" | "device" | "game";
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label={`Illustration for ${title}`}
      className="absolute inset-0 size-full"
    >
      <defs>
        <pattern
          id={`g-${kind}`}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M40 0H0V40"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".08"
          />
        </pattern>
      </defs>
      <rect
        width="800"
        height="500"
        fill={`url(#g-${kind})`}
        className="text-foreground"
      />
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === "web" && (
          <>
            <rect x="170" y="110" width="460" height="280" rx="16" />
            <path d="M170 160h460" />
            <circle cx="198" cy="135" r="5" />
            <circle cx="220" cy="135" r="5" />
            <rect x="205" y="190" width="170" height="80" rx="8" />
            <rect x="395" y="190" width="200" height="30" rx="6" />
            <rect x="395" y="240" width="140" height="30" rx="6" />
            <path d="M205 300h390M205 335h300" strokeOpacity=".6" />
          </>
        )}
        {kind === "ml" && (
          <>
            <path d="M150 360h500M150 360V120" />
            {[
              [220, 300],
              [270, 260],
              [310, 290],
              [360, 220],
              [420, 240],
              [470, 170],
              [520, 200],
              [580, 140],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="7" fill="var(--accent)" />
            ))}
            <path
              d="M200 320L600 130"
              strokeDasharray="8 10"
              stroke="var(--clean)"
            />
            <circle cx="640" cy="110" r="34" stroke="var(--dirty)" />
            <path
              d="M640 60v-14M640 174v14M590 110h-14M704 110h14"
              stroke="var(--dirty)"
            />
          </>
        )}
        {kind === "device" && (
          <>
            <rect x="260" y="150" width="280" height="200" rx="20" />
            <circle cx="400" cy="250" r="62" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path
                key={a}
                d="M400 250 L400 198"
                transform={`rotate(${a} 400 250)`}
                stroke="var(--clean)"
              />
            ))}
            <path
              d="M120 230q40-30 80 0t80 0M520 230q40-30 80 0t80 0M120 290q40-30 80 0t80 0M520 290q40-30 80 0t80 0"
              stroke="var(--dirty)"
              strokeOpacity=".8"
            />
          </>
        )}
        {kind === "game" && (
          <>
            <rect x="190" y="170" width="420" height="180" rx="70" />
            <path d="M270 225v50M245 250h50" />
            <circle cx="500" cy="235" r="14" />
            <circle cx="545" cy="270" r="14" />
            <path d="M360 230h80M360 270h80" strokeOpacity=".6" />
          </>
        )}
      </g>
    </svg>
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
