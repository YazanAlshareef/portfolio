"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import GlareLoop from "@/components/GlareLoop";
import { ACCENT } from "@/data/palette";
import ProjectScene from "@/components/ProjectScene";
import type { Project } from "@/data/site";

/**
 * The projects strip. It starts exactly at the left edge of the "M" in the
 * heading and anything scrolled past that edge is cut off. The wheel moves the
 * strip sideways only while the pointer is between that edge and the right end
 * of the arrow buttons, and only while there is room to move. Everywhere else,
 * and once the first or last project is reached, the page scrolls normally.
 * Buttons, arrow keys, trackpad swipes and touch swipes work too.
 */
export default function Gallery({ slides }: { slides: Project[] }) {
  const section = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const raf = useRef(0);
  const gesture = useRef<{ idx: number; moved: number } | null>(null);
  const snapTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [fade, setFade] = useState(1);

  const maxLeft = () => {
    const el = track.current;
    return el ? el.scrollWidth - el.clientWidth : 0;
  };

  // Eases the strip toward `target` so wheel steps feel like one smooth glide.
  const glideRef = useRef<() => void>(() => {});
  useEffect(() => {
    glideRef.current = () => {
      const el = track.current;
      if (!el) return;
      const diff = target.current - el.scrollLeft;
      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = target.current;
        raf.current = 0;
        return;
      }
      el.scrollLeft += diff * 0.16;
      raf.current = requestAnimationFrame(() => glideRef.current());
    };
  }, []);

  const moveTo = useCallback((x: number, instant = false) => {
    const el = track.current;
    if (!el) return;
    target.current = Math.max(0, Math.min(x, el.scrollWidth - el.clientWidth));
    if (
      instant ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.scrollLeft = target.current;
      return;
    }
    if (!raf.current)
      raf.current = requestAnimationFrame(() => glideRef.current());
  }, []);

  // scrollLeft that puts each card in the middle of the strip.
  const cardStarts = () => {
    const el = track.current;
    if (!el) return [];
    const kids = Array.from(el.querySelectorAll<HTMLElement>("[data-slide]"));
    return kids.map((c) =>
      Math.round(c.offsetLeft + c.offsetWidth / 2 - el.clientWidth / 2),
    );
  };

  // Keep the left cut-off lined up with the heading's "M".
  useEffect(() => {
    const align = () => {
      const t = title.current;
      const el = track.current;
      if (!t || !el) return;
      el.style.setProperty("--edge", `${t.getBoundingClientRect().left}px`);
    };
    align();
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, []);

  // Wheel over the strip scrolls it sideways until it runs out of room.
  useEffect(() => {
    const el = track.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const right = head.current?.getBoundingClientRect().right ?? Infinity;
      if (e.clientX > right) return; // past the arrow buttons: the page scrolls
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const dx = e.deltaMode === 1 ? e.deltaX * 16 : e.deltaX;
      const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (delta === 0) return;
      const max = maxLeft();
      const base = raf.current ? target.current : el.scrollLeft;
      if ((delta > 0 && base >= max - 1) || (delta < 0 && base <= 1)) return; // at an end: page scrolls
      e.preventDefault();
      e.stopPropagation(); // keeps the page's smooth scroll from also moving
      if (!gesture.current) {
        const starts = cardStarts();
        const idx = starts.reduce(
          (b, s, k) =>
            Math.abs(s - base) < Math.abs(starts[b] - base) ? k : b,
          0,
        );
        gesture.current = { idx, moved: 0 };
      }
      gesture.current.moved += delta;
      moveTo(base + delta);
      clearTimeout(snapTimer.current);
      snapTimer.current = setTimeout(() => {
        const starts = cardStarts();
        const here = target.current;
        let nearest = starts.reduce(
          (a, b) => (Math.abs(b - here) < Math.abs(a - here) ? b : a),
          starts[0] ?? 0,
        );
        // A short flick still moves one card in the direction of travel.
        const g = gesture.current;
        if (g && Math.abs(g.moved) > 30 && starts[g.idx] === nearest) {
          const next = Math.max(
            0,
            Math.min(starts.length - 1, g.idx + (g.moved > 0 ? 1 : -1)),
          );
          nearest = starts[next];
        }
        gesture.current = null;
        moveTo(nearest);
      }, 180);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(snapTimer.current);
      cancelAnimationFrame(raf.current);
      el.removeEventListener("wheel", onWheel);
    };
  }, [moveTo]);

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
      { root: el, threshold: 0.4 },
    );
    el.querySelectorAll("[data-slide]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // The page background belongs to the project on screen. It starts once the
  // top of the section is a quarter of the way up the screen, and ends the
  // moment the last line under the cards leaves the top of the screen.
  useEffect(() => {
    let tick = 0;
    const check = () => {
      tick = 0;
      const s = section.current;
      const line = bar.current?.parentElement;
      if (!s || !line) return;
      const top = s.getBoundingClientRect().top;
      const end = line.getBoundingClientRect().bottom;
      setInView(top < window.innerHeight * 0.75 && end > 0);
      // Dim the background over the last stretch so the text under the cards stays readable.
      const t = Math.min(1, Math.max(0, end / (window.innerHeight * 0.55)));
      setFade(Math.round(t * t * (3 - 2 * t) * 20) / 20);
    };
    const onScroll = () => {
      if (!tick) tick = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(tick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Where the colour burst starts: the middle of the centred project picture.
  const getOrigin = useCallback(() => {
    const el = track.current;
    if (!el) return null;
    const box = el.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    let best: HTMLElement | null = null;
    let bd = Infinity;
    el.querySelectorAll<HTMLElement>("[data-slide] .shot").forEach((n) => {
      const r = n.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - cx);
      if (d < bd) {
        bd = d;
        best = n;
      }
    });
    const r = (best as HTMLElement | null)?.getBoundingClientRect();
    return { x: cx, y: r ? r.top + r.height / 2 : window.innerHeight * 0.45 };
  }, []);

  const go = (dir: number) => {
    const starts = cardStarts();
    const here = raf.current
      ? target.current
      : (track.current?.scrollLeft ?? 0);
    const i = starts.reduce(
      (best, s, k) =>
        Math.abs(s - here) < Math.abs(starts[best] - here) ? k : best,
      0,
    );
    const next = Math.max(0, Math.min(starts.length - 1, i + dir));
    moveTo(starts[next]);
  };

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    if (!raf.current) target.current = t.scrollLeft;
    const max = t.scrollWidth - t.clientWidth;
    if (bar.current)
      bar.current.style.transform = `scaleX(${max > 0 ? t.scrollLeft / max : 0})`;
    const starts = cardStarts();
    const i = starts.reduce(
      (best, s, k) =>
        Math.abs(s - t.scrollLeft) < Math.abs(starts[best] - t.scrollLeft)
          ? k
          : best,
      0,
    );
    if (counter.current)
      counter.current.textContent = String(i + 1).padStart(2, "0");
    setActive((a) => (a === i ? a : i));
  };

  return (
    <section
      ref={section}
      aria-labelledby="work"
      className="w-full pt-20 pb-10 lg:pt-16"
      style={
        { "--pc": ACCENT[slides[active]?.theme ?? "pixels"] } as CSSProperties
      }
    >
      <ProjectScene
        theme={slides[active]?.theme}
        on={inView}
        fade={fade}
        origin={getOrigin}
      />
      <div
        ref={head}
        className="mx-auto mb-4 flex w-full max-w-6xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6"
      >
        <div>
          <p className="pc-label font-mono text-xs tracking-widest uppercase">
            Work
          </p>
          <h2
            id="work"
            ref={title}
            data-words
            className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl"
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
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            go(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects. Use the left and right arrow keys to move between projects."
        className="gallery-track"
      >
        <div className="gallery-spacer" aria-hidden="true" />
        {slides.map((p, i) => (
          <article
            key={p.title}
            data-slide
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${p.title}`}
            style={{ "--pc": ACCENT[p.theme ?? "pixels"] } as CSSProperties}
            className="gallery-card pc-card group flex min-w-0 flex-col gap-4 overflow-hidden rounded-3xl border p-4 transition-colors duration-700 sm:p-5"
          >
            <div className="shot relative aspect-16/10 min-h-0 overflow-hidden rounded-2xl border border-line bg-black/30 lg:aspect-auto lg:flex-1">
              {p.image && (
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  quality={90}
                  sizes="(min-width: 768px) 46rem, 88vw"
                  className={`absolute inset-0 size-full object-contain p-2 transition-transform duration-700 group-hover:scale-[1.02] ${p.art === "glare" ? "!w-[62%]" : ""}`}
                />
              )}
              {p.art === "glare" && (
                <div className="absolute top-0 right-0 bottom-0 flex w-[38%] items-center p-3">
                  <GlareLoop />
                </div>
              )}
              <div className="slats" aria-hidden="true">
                {Array.from({ length: 6 }, (_, k) => (
                  <span key={k} style={{ animationDelay: `${k * 70}ms` }} />
                ))}
              </div>
              <span className="pc-btn absolute top-3 left-3 rounded-full px-3 py-0.5 font-mono text-xs">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="grid shrink-0 gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/80 text-pretty">
                  {p.summary}
                </p>
                {p.proof && (
                  <p className="pc-label text-[13px] leading-snug font-medium">
                    {p.proof}
                  </p>
                )}
                {p.art !== "glare" && actionsOf(p)}
              </div>
              <div className="space-y-3">
                {p.built && (
                  <div>
                    <p className="pc-label font-mono text-[11px] tracking-widest uppercase">
                      What I built
                    </p>
                    <ul className="mt-1.5 space-y-1.5 text-[13px] leading-snug">
                      {p.built.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="pc-dot mt-1.5 size-1.5 shrink-0 rounded-full"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <ul aria-label="Tools used" className="flex flex-wrap gap-1.5">
                  {(p.tools ?? p.stack).map((t) => (
                    <li
                      key={t}
                      className="pc-chip rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {p.art === "glare" && actionsOf(p)}
              </div>
            </div>
          </article>
        ))}
        <div className="gallery-spacer" aria-hidden="true" />
      </div>
      <div className="mx-auto mt-4 h-px max-w-6xl bg-line" aria-hidden="true">
        <div ref={bar} className="pc-bar h-px origin-left scale-x-0" />
      </div>
    </section>
  );
}

function actionsOf(p: Project) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.demo && (
        <a
          href={p.demo}
          className="btn pc-btn !px-4 !py-2 text-sm"
          target="_blank"
          rel="noreferrer"
        >
          Live demo <Arrow className="-rotate-45" />
        </a>
      )}
      {p.repo && (
        <a
          href={p.repo}
          className="btn pc-btn-ghost !px-4 !py-2 text-sm"
          target="_blank"
          rel="noreferrer"
        >
          View code on GitHub
        </a>
      )}
      {p.codeNote && !p.repo && (
        <span className="font-mono text-xs text-muted">{p.codeNote}</span>
      )}
    </div>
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
