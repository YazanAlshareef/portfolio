"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: a grid of points that drift on a slow wave and get pushed
 * away from the pointer, like rows of data being sorted. Canvas 2D, paused
 * when off screen or in a hidden tab, drawn once (static) under reduced motion.
 */
export default function FieldCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 30;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    // per point: offset x, offset y, velocity x, velocity y
    let state = new Float32Array(0);
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = true;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      state = new Float32Array(cols * rows * 4);
      if (reduced) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const R = 140;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = (j * cols + i) * 4;
          const bx = i * GAP;
          const by = j * GAP;
          const wave = reduced ? 0 : Math.sin(i * 0.25 + t * 0.9) * Math.cos(j * 0.2 + t * 0.6) * 3;

          if (!reduced) {
            const dx = bx + state[k] - pointer.x;
            const dy = by + state[k + 1] - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (pointer.active && d2 < R * R) {
              const d = Math.sqrt(d2) || 1;
              const f = (1 - d / R) * 2.2;
              state[k + 2] += (dx / d) * f;
              state[k + 3] += (dy / d) * f;
            }
            // spring back home with damping
            state[k + 2] += -state[k] * 0.045;
            state[k + 3] += -state[k + 1] * 0.045;
            state[k + 2] *= 0.86;
            state[k + 3] *= 0.86;
            state[k] += state[k + 2];
            state[k + 1] += state[k + 3];
          }

          const ox = state[k];
          const oy = state[k + 1];
          const disp = Math.min(1, Math.hypot(ox, oy) / 22);
          // fade toward the bottom so text stays readable
          const fade = 1 - Math.min(1, (by / h) * 0.9);
          ctx.globalAlpha = (0.3 + disp * 0.7) * fade;
          ctx.fillStyle = disp > 0.15 ? "#ff6a3d" : "#efe9df";
          const s = 1.5 + disp * 1.8;
          ctx.fillRect(bx + ox + wave - s / 2, by + oy - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      t += 1 / 60;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !document.hidden && !reduced) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onVis = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    start();

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
