"use client";

import { useEffect, useRef } from "react";
import { watchZone } from "./zone";

/**
 * Background for About: ribbons of light flowing along an invisible current.
 * Move the pointer and the current curls into a whirlpool around it; click and
 * the ribbons are blown outward. Static under reduced motion.
 */
type R = { x: number; y: number; h: [number, number][]; hue: number; sp: number };

export default function FlowBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const COLORS = ["126,224,192", "138,164,255", "255,106,61", "192,132,252"];
    const TRAIL = 22;
    let w = 0,
      h = 0,
      raf = 0,
      last = 0,
      visible = false,
      t = 0;
    const mouse = { x: -999, y: -999 };
    let blast = 0,
      bx = 0,
      by = 0;
    let rs: R[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 640 ? 70 : 150;
      rs = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        h: [],
        hue: i % COLORS.length,
        sp: 1.2 + Math.random() * 1.6,
      }));
    };

    const angle = (x: number, y: number) =>
      (Math.sin(x * 0.0036 + t * 0.35) +
        Math.sin(y * 0.0049 - t * 0.27) +
        Math.sin((x + y) * 0.0027 + t * 0.19)) *
      1.1;

    const step = (dt: number) => {
      for (const r of rs) {
        const a = angle(r.x, r.y);
        let vx = Math.cos(a) * r.sp,
          vy = Math.sin(a) * r.sp;
        const dx = r.x - mouse.x,
          dy = r.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 280) {
          const k = 1 - d / 280;
          // curl around the pointer, with a little pull inward
          vx += (-dy / (d || 1)) * k * 4.2 - (dx / (d || 1)) * k * 0.8;
          vy += (dx / (d || 1)) * k * 4.2 - (dy / (d || 1)) * k * 0.8;
        }
        if (blast > 0) {
          const ex = r.x - bx,
            ey = r.y - by,
            ed = Math.hypot(ex, ey) || 1;
          if (ed < 420) {
            const k = (1 - ed / 420) * blast * 9;
            vx += (ex / ed) * k;
            vy += (ey / ed) * k;
          }
        }
        r.x += vx * dt;
        r.y += vy * dt;
        r.h.push([r.x, r.y]);
        if (r.h.length > TRAIL) r.h.shift();
        if (r.x < -40 || r.x > w + 40 || r.y < -40 || r.y > h + 40) {
          r.x = Math.random() * w;
          r.y = Math.random() * h;
          r.h = [];
        }
      }
      blast = Math.max(0, blast - 0.03 * dt);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const r of rs) {
        const n = r.h.length;
        if (n < 3) continue;
        const col = COLORS[r.hue];
        for (let i = 1; i < n; i++) {
          const k = i / n;
          ctx.strokeStyle = `rgba(${col},${k * 0.42})`;
          ctx.lineWidth = 0.6 + k * 2;
          ctx.beginPath();
          ctx.moveTo(r.h[i - 1][0], r.h[i - 1][1]);
          ctx.lineTo(r.h[i][0], r.h[i][1]);
          ctx.stroke();
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return;
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      t += 0.016 * dt;
      step(dt);
      draw();
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onDown = (e: PointerEvent) => {
      bx = e.clientX;
      by = e.clientY;
      blast = 1;
    };

    const stop = watchZone((z) => {
      visible = z === "about";
      canvas.style.opacity = visible ? "1" : "0";
    });
    resize();
    window.addEventListener("resize", resize);
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
    }
    if (reduced) {
      for (let i = 0; i < 40; i++) step(1);
      draw();
    } else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="flow pointer-events-none fixed inset-0 -z-10 size-full opacity-0 transition-opacity duration-700"
    />
  );
}
