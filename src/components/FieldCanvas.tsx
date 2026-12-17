"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: a field of tiny pixel-art game characters. They bob in
 * place and scatter away from the pointer, then spring back. All eight
 * sprites are original drawings made for this page (a slime, a ghost, a
 * robot, a cat, a gamepad, a mushroom, a ninja and a heart); none is taken
 * from an existing game or show.
 *
 * Canvas 2D, paused when off screen or in a hidden tab, drawn once (static)
 * under reduced motion.
 */

// "#" body, "a" highlight, "e" eyes or detail, "." empty. 12 columns each.
const SPRITES: string[][] = [
  // slime
  [
    "............",
    "....####....",
    "..########..",
    ".##########.",
    ".#e######e#.",
    ".#e######e#.",
    ".##########.",
    "############",
    "############",
    ".##########.",
    "..########..",
  ],
  // ghost
  [
    "...######...",
    "..########..",
    ".##########.",
    ".##ee##ee##.",
    ".##ee##ee##.",
    ".##########.",
    ".##########.",
    ".##########.",
    ".##.####.##.",
    "..#..##..#..",
    "............",
  ],
  // robot
  [
    ".....##.....",
    ".....##.....",
    "..########..",
    ".##########.",
    ".#ee####ee#.",
    ".#ee####ee#.",
    ".##########.",
    ".#.######.#.",
    "..########..",
    "...##..##...",
    "..###..###..",
  ],
  // cat
  [
    ".#........#.",
    ".##......##.",
    ".##########.",
    ".##########.",
    ".#ee####ee#.",
    ".##########.",
    ".####aa####.",
    ".##########.",
    "..########..",
    "..##....##..",
    "............",
  ],
  // gamepad
  [
    "............",
    "..########..",
    ".##########.",
    "###e####a###",
    "##eee##a#a##",
    "###e####a###",
    "############",
    "####....####",
    "###......###",
    "............",
    "............",
  ],
  // mushroom
  [
    "...######...",
    "..########..",
    ".##aa##aa##.",
    ".##aa##aa##.",
    ".##########.",
    "..########..",
    "....####....",
    "....#ee#....",
    "....####....",
    "....####....",
    "...######...",
  ],
  // ninja
  [
    "...######...",
    "..########..",
    ".##########.",
    "aaaaaaaaaaa.",
    ".##e####e##.",
    ".##########.",
    ".##########.",
    "..########..",
    "..##....##..",
    "..##....##..",
    "............",
  ],
  // heart
  [
    "..###..###..",
    ".##########.",
    "############",
    "############",
    "############",
    ".##########.",
    "..########..",
    "...######...",
    "....####....",
    ".....##.....",
    "............",
  ],
];

const TINTS = [
  "#efe9df",
  "#efe9df",
  "#efe9df",
  "#ff6a3d",
  "#7ee0c0",
  "#f3b45a",
];
const INK = "#0e0d0b";
const SCALE = 3;
const CELL = 96;

function renderSprite(rows: string[], tint: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 12 * SCALE;
  c.height = rows.length * SCALE;
  const g = c.getContext("2d")!;
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === ".") return;
      g.fillStyle = ch === "e" ? INK : ch === "a" ? "#ffffff" : tint;
      g.fillRect(x * SCALE, y * SCALE, SCALE, SCALE);
    });
  });
  return c;
}

// Small seeded generator, so the layout is the same on every load.
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Critter = {
  hx: number;
  hy: number;
  img: HTMLCanvasElement;
  phase: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
};

export default function FieldCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const sprites = SPRITES.map((rows) =>
      TINTS.map((t) => renderSprite(rows, t)),
    );
    let critters: Critter[] = [];
    let w = 0;
    let h = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = true;
    let t = 0;

    const layout = () => {
      const rand = rng(7);
      critters = [];
      const cols = Math.ceil(w / CELL) + 1;
      const rows = Math.ceil(h / CELL) + 1;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const kind = Math.floor(rand() * sprites.length);
          const tint = Math.floor(rand() * TINTS.length);
          critters.push({
            hx: i * CELL + (j % 2) * (CELL / 2) + (rand() - 0.5) * 28,
            hy: j * CELL + (rand() - 0.5) * 28,
            img: sprites[kind][tint],
            phase: rand() * Math.PI * 2,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const R = 150;
      for (const c of critters) {
        if (!reduced) {
          const dx = c.hx + c.ox - pointer.x;
          const dy = c.hy + c.oy - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (pointer.active && d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * 2.6;
            c.vx += (dx / d) * f;
            c.vy += (dy / d) * f;
          }
          // spring back home with damping
          c.vx += -c.ox * 0.04;
          c.vy += -c.oy * 0.04;
          c.vx *= 0.86;
          c.vy *= 0.86;
          c.ox += c.vx;
          c.oy += c.vy;
        }
        const bob = reduced ? 0 : Math.sin(t * 1.6 + c.phase) * 2.5;
        const disp = Math.min(1, Math.hypot(c.ox, c.oy) / 40);
        const fade = 1 - Math.min(1, (c.hy / h) * 0.85);
        ctx.globalAlpha = (0.2 + disp * 0.75) * fade;
        const s = 1 + disp * 0.25;
        const iw = c.img.width * s;
        const ih = c.img.height * s;
        ctx.drawImage(
          c.img,
          Math.round(c.hx + c.ox - iw / 2),
          Math.round(c.hy + c.oy + bob - ih / 2),
          iw,
          ih,
        );
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      layout();
      if (reduced) draw();
    };

    const loop = () => {
      t += 1 / 60;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !document.hidden && !reduced)
        raf = requestAnimationFrame(loop);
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

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
