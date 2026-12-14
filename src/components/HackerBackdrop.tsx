"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01ABCDEF<>/{}[]=+*#";

/**
 * Original purple "hacker terminal" mood: falling hex and binary columns, a
 * drifting perspective grid and scanlines. Drawn here, no game art involved.
 * Kept dim so the headline and photo stay readable. Static under reduced motion.
 */
export default function HackerBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const root = useRef<HTMLDivElement>(null);

  // A soft violet glow follows the pointer (fine pointers only, not under reduced motion).
  useEffect(() => {
    const el = root.current;
    if (
      !el ||
      !window.matchMedia(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--glow", "1");
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const size = 16;
    let cols: number[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${size}px ui-monospace, monospace`;
      cols = Array.from(
        { length: Math.ceil(w / size) },
        () => Math.random() * (h / size),
      );
      ctx.clearRect(0, 0, w, h);
    };

    const step = (t: number) => {
      raf = requestAnimationFrame(step);
      if (t - last < 70) return;
      last = t;
      // Fade previous frame to leave trails.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      cols.forEach((y, i) => {
        if (i % 2) return; // every other column keeps it sparse
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        ctx.fillStyle =
          Math.random() > 0.96
            ? "rgba(236,180,255,0.9)"
            : "rgba(168,85,247,0.75)";
        ctx.fillText(ch, i * size, y * size);
        cols[i] = y * size > h && Math.random() > 0.975 ? 0 : y + 1;
      });
    };

    resize();
    if (reduced) {
      // One still frame of glyphs.
      ctx.fillStyle = "rgba(168,85,247,0.35)";
      for (let i = 0; i < 160; i++) {
        ctx.fillText(
          GLYPHS[i % GLYPHS.length],
          Math.random() * w,
          Math.random() * h,
        );
      }
    } else {
      raf = requestAnimationFrame(step);
    }
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[var(--glow,0)] transition-opacity duration-500 bg-[radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),rgb(192_132_252/0.22),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgb(88_28_135/0.55),transparent_60%),radial-gradient(ellipse_at_85%_80%,rgb(190_24_93/0.25),transparent_55%)]" />
      <div className="hacker-grid absolute inset-x-[-20%] bottom-0 h-3/4" />
      <canvas ref={ref} className="absolute inset-0 size-full opacity-40" />
      <div className="hacker-scan absolute inset-0" />
    </div>
  );
}
