"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Project } from "@/data/site";

const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  building: "In progress",
  done: "Built",
  planned: "Coming soon",
};

/**
 * Every project as a numbered list. On a fine pointer, hovering a row with a
 * screenshot shows that screenshot following the cursor.
 */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Project["image"] | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = preview.current;
    if (!fine || reduced || !el) return;
    setEnabled(true);
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 110);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <ol className="border-t border-line" onPointerLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li
            key={p.title}
            data-fade
            onPointerEnter={() => setActive(p.image ?? null)}
            className="index-row grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b border-line py-6 md:grid-cols-[3rem_1.1fr_1.4fr_auto] md:items-baseline"
          >
            <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="index-title text-xl font-semibold tracking-tight transition-colors sm:text-2xl">
              {p.title}
            </h3>
            <div className="col-start-2 md:col-start-auto">
              <p className="text-muted">{p.summary}</p>
              <p className="mt-2 font-mono text-xs text-muted/80">{p.stack.join(" · ")}</p>
            </div>
            <div className="col-start-2 flex flex-wrap items-center gap-4 text-sm md:col-start-auto md:justify-end">
              <span className="rounded-sm border border-line px-2 py-0.5 font-mono text-xs text-clean">
                {statusLabel[p.status]}
              </span>
              {p.demo && (
                <a href={p.demo} className="draw" target="_blank" rel="noreferrer">
                  Live demo
                </a>
              )}
              {p.repo && (
                <a href={p.repo} className="draw" target="_blank" rel="noreferrer">
                  Code
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden w-80 overflow-hidden rounded-xl border border-line shadow-2xl shadow-black/60 transition-[opacity,scale] duration-300 md:block"
        style={{ opacity: enabled && active ? 1 : 0, scale: enabled && active ? "1" : "0.85" }}
      >
        {active && (
          // eslint-disable-next-line @next/next/no-img-element -- decorative cursor preview, already optimised webp
          <img src={active.src} alt="" className="aspect-16/10 w-full object-cover object-top" />
        )}
      </div>
    </>
  );
}
