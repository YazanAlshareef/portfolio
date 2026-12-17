"use client";

import { useEffect, useRef } from "react";
import { watchZone } from "./zone";

/**
 * Living network behind the case studies, skills and experience. Nodes
 * drift on their own and join to their neighbours with thin lines. Move the
 * pointer and nearby nodes are pulled toward it and wired to it, so it looks
 * like you are plugging into the data. A click sends a pulse along the links.
 * Pauses while a project background is showing, and is static under reduced motion.
 */
export default function NetworkBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const LINK = 150,
      PULL = 220;
    let w = 0,
      h = 0,
      raf = 0,
      last = 0,
      visible = false;
    const mouse = { x: -999, y: -999, on: false };
    const pulses: { x: number; y: number; t: number }[] = [];
    type N = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: N[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (w * h) / (fine ? 16000 : 26000)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1.2 + Math.random() * 1.6,
      }));
    };

    const draw = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      // Soft coloured light drifting behind the network, so it is not just dark.
      const blobs: [string, number, number, number][] = [
        ["70,200,230", 0.2, 0.3, 0.0],
        ["170,110,255", 0.8, 0.45, 2.1],
        ["255,140,90", 0.5, 0.85, 4.2],
      ];
      for (const [rgb, bx, by, ph] of blobs) {
        const cx = w * (bx + Math.sin(now / 5200 + ph) * 0.12);
        const cy = h * (by + Math.cos(now / 6100 + ph) * 0.12);
        const r = Math.max(w, h) * 0.5;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, `rgba(${rgb},0.2)`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      for (const n of nodes) {
        if (mouse.on) {
          const dx = mouse.x - n.x,
            dy = mouse.y - n.y,
            d = Math.hypot(dx, dy);
          if (d < PULL && d > 40) {
            n.vx += (dx / d) * 0.05 * dt;
            n.vy += (dy / d) * 0.05 * dt;
          }
        }
        n.vx *= Math.pow(0.985, dt);
        n.vy *= Math.pow(0.985, dt);
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -10) n.x = w + 10;
        else if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10;
        else if (n.y > h + 10) n.y = -10;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(190,215,255,${(1 - d / LINK) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (mouse.on) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (d < PULL) {
            ctx.strokeStyle = `rgba(255,106,61,${(1 - d / PULL) * 0.55})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(200,225,255,0.6)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, 6.3);
        ctx.fill();
      }
      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        const age = Math.max(0, now - p.t);
        if (age > 1100) {
          pulses.splice(k, 1);
          continue;
        }
        const rad = age * 0.45;
        ctx.strokeStyle = `rgba(255,106,61,${0.5 * (1 - age / 1100)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, 6.3);
        ctx.stroke();
        for (const n of nodes) {
          if (Math.abs(Math.hypot(n.x - p.x, n.y - p.y) - rad) < 14) {
            ctx.fillStyle = `rgba(255,106,61,${0.9 * (1 - age / 1100)})`;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r + 2.5, 0, 6.3);
            ctx.fill();
          }
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.documentElement.dataset.scene === "on") return;
      if (now - last < 33) return;
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      draw(now, dt);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };
    const onDown = (e: PointerEvent) => {
      pulses.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    };

    // Shown only in the "net" zone: case studies, skills, experience.
    const stop = watchZone((z) => {
      visible = z === "net";
      canvas.style.opacity = visible ? "1" : "0";
    });

    resize();
    window.addEventListener("resize", resize);
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
      window.addEventListener("pointerdown", onDown, { passive: true });
    }
    if (reduced) {
      draw(0, 0);
    } else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="net pointer-events-none fixed inset-0 -z-10 size-full opacity-0 transition-opacity duration-700"
    />
  );
}
