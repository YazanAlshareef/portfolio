"use client";

import { useEffect, useRef } from "react";
import type { Theme } from "@/data/site";
import { ACCENT } from "@/data/palette";

/**
 * Full-page background for the projects strip. Each project has its own
 * theme: coins for FinWise, mosques for the Quran tracker, adhkar for Keys of
 * Dunya, cells for Excel, cylinders for SQL and so on. When the project on
 * screen changes, the old shapes fade, a shockwave pops from behind the
 * screenshot and the new theme's shapes burst out and settle into motion.
 */

type Cfg = {
  tint: string;
  colors: string[];
  items: string[];
  motion: "fall" | "rise" | "float";
  size: [number, number];
  font: string;
  backdrop?: "mosque" | "bridge" | "sunset" | "grid" | "rows";
};

const SANS = "600 {s}px ui-sans-serif, system-ui, sans-serif";
const MONO = "600 {s}px ui-monospace, Consolas, monospace";
const ARABIC = "600 {s}px 'Noto Naskh Arabic', 'Segoe UI', 'Arial', sans-serif";

const THEMES: Record<Theme, Cfg> = {
  school: {
    tint: "232,143,160",
    colors: ["#e88fa0", "#efe9df", "#f3b45a"],
    items: ["@arch", "@book", "ABC", "Hello", "London", "@arch", "IELTS"],
    motion: "rise",
    size: [22, 46],
    font: SANS,
    backdrop: "bridge",
  },
  money: {
    tint: "243,180,90",
    colors: ["#f3b45a", "#7ee0c0", "#efe9df"],
    items: ["@coin", "@coin", "$", "€", "£", "﷼", "%", "@bar"],
    motion: "fall",
    size: [20, 52],
    font: SANS,
  },
  pixels: {
    tint: "255,106,61",
    colors: ["#ff6a3d", "#7ee0c0", "#f3b45a", "#8aa4ff"],
    items: ["@px", "@px", "@px", "@pad", "HP", "A", "B", "@heart"],
    motion: "float",
    size: [18, 40],
    font: MONO,
  },
  sun: {
    tint: "243,180,90",
    colors: ["#f3b45a", "#ff6a3d", "#efe9df"],
    items: ["@car", "@sunrays", "%", "KSI", "@car"],
    motion: "float",
    size: [26, 54],
    font: MONO,
    backdrop: "sunset",
  },
  docs: {
    tint: "138,164,255",
    colors: ["#8aa4ff", "#efe9df", "#7ee0c0"],
    items: ["@doc", "[1]", "[2]", "[3]", "@doc", "cite"],
    motion: "rise",
    size: [22, 48],
    font: MONO,
  },
  eval: {
    tint: "126,224,192",
    colors: ["#7ee0c0", "#ff6a3d", "#efe9df"],
    items: ["@check", "@cross", "@bar", "@check", "40"],
    motion: "float",
    size: [22, 46],
    font: MONO,
  },
  invoice: {
    tint: "126,224,192",
    colors: ["#7ee0c0", "#efe9df", "#f3b45a"],
    items: ["@doc", "$", "INV", "Total", "@check", "@doc"],
    motion: "fall",
    size: [22, 48],
    font: MONO,
  },
  shield: {
    tint: "138,164,255",
    colors: ["#8aa4ff", "#7ee0c0", "#efe9df"],
    items: ["@shield", "SELECT", "@lock", "READ ONLY", "@shield"],
    motion: "float",
    size: [20, 46],
    font: MONO,
  },
  numbers: {
    tint: "126,224,192",
    colors: ["#7ee0c0", "#2f9e6e", "#efe9df"],
    items: ["12", "48", "305", "SUM", "=", "%", "@cell", "1,204", "@bar"],
    motion: "rise",
    size: [20, 46],
    font: MONO,
    backdrop: "grid",
  },
  mosque: {
    tint: "126,224,192",
    colors: ["#7ee0c0", "#efe9df", "#f3b45a"],
    items: ["@star8", "@crescent", "@star8", "@arch", "@star8"],
    motion: "float",
    size: [20, 50],
    font: SANS,
    backdrop: "mosque",
  },
  adhkar: {
    tint: "243,180,90",
    colors: ["#f3b45a", "#efe9df", "#7ee0c0"],
    items: [
      "سبحان الله",
      "الحمد لله",
      "الله أكبر",
      "لا إله إلا الله",
      "أستغفر الله",
      "Fiqh",
      "Sunnah",
      "Dhikr",
    ],
    motion: "rise",
    size: [24, 44],
    font: ARABIC,
  },
  bell: {
    tint: "243,180,90",
    colors: ["#f3b45a", "#efe9df", "#7ee0c0"],
    items: ["@bell", "@envelope", "@check", "@envelope", "9:00", "New"],
    motion: "fall",
    size: [22, 46],
    font: SANS,
  },
  csv: {
    tint: "243,180,90",
    colors: ["#f3b45a", "#7ee0c0", "#efe9df"],
    items: [",", ",", ";", "null", "NaN", "name,age", '""', "@rows"],
    motion: "fall",
    size: [22, 52],
    font: MONO,
    backdrop: "rows",
  },
  score: {
    tint: "255,106,61",
    colors: ["#ff6a3d", "#7ee0c0", "#efe9df"],
    items: ["7/10", "@check", "match", "gap", "@bar", "Alt+Shift+F"],
    motion: "float",
    size: [20, 42],
    font: MONO,
  },
  keys: {
    tint: "239,233,223",
    colors: ["#efe9df", "#ff6a3d", "#7ee0c0"],
    items: [
      "@key:Ctrl",
      "@key:Shift",
      "@key:Alt",
      "@key:Esc",
      "@key:Tab",
      "@key:P",
      "@key:K",
    ],
    motion: "fall",
    size: [34, 60],
    font: MONO,
  },
  cells: {
    tint: "126,224,192",
    colors: ["#7ee0c0", "#2f9e6e", "#efe9df"],
    items: ["@cell", "@cell", "+", "A1", "B2", "SUM", "="],
    motion: "float",
    size: [22, 48],
    font: MONO,
    backdrop: "grid",
  },
  database: {
    tint: "138,164,255",
    colors: ["#8aa4ff", "#efe9df", "#7ee0c0"],
    items: ["@db", "@db", "SELECT", "JOIN", "WHERE", "GROUP BY", "@table"],
    motion: "rise",
    size: [24, 52],
    font: MONO,
  },
  prompt: {
    tint: "243,180,90",
    colors: ["#f3b45a", "#efe9df", "#7ee0c0"],
    items: ["> prompt", "{{col}}", "@cursor", "Write SQL", "Clean this", "###"],
    motion: "rise",
    size: [18, 34],
    font: MONO,
  },
};

type P = {
  x: number;
  y: number;
  bx: number;
  by: number;
  rot: number;
  vr: number;
  s: number;
  item: string;
  color: string;
  a: number;
  max: number;
  dying: boolean;
  sway: number;
  ph: number;
};

function shape(
  ctx: CanvasRenderingContext2D,
  name: string,
  s: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.5, s / 14);
  ctx.lineJoin = "round";
  const r = s / 2;
  switch (name) {
    case "coin":
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 6.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.7, 0, 6.3);
      ctx.globalAlpha *= 0.5;
      ctx.stroke();
      ctx.globalAlpha *= 2;
      ctx.font = `700 ${s * 0.6}px ui-sans-serif, system-ui`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("$", 0, 1);
      break;
    case "bar":
      for (let i = 0; i < 4; i++)
        ctx.fillRect(
          -r + i * (s / 4),
          r - (0.3 + 0.18 * ((i * 3) % 4)) * s,
          s / 6,
          (0.3 + 0.18 * ((i * 3) % 4)) * s,
        );
      break;
    case "doc":
      ctx.strokeRect(-r * 0.7, -r, s * 0.7, s);
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.4, -r * 0.4 + i * r * 0.5);
        ctx.lineTo(r * 0.4, -r * 0.4 + i * r * 0.5);
        ctx.stroke();
      }
      break;
    case "check":
      ctx.beginPath();
      ctx.moveTo(-r * 0.7, 0);
      ctx.lineTo(-r * 0.2, r * 0.5);
      ctx.lineTo(r * 0.7, -r * 0.5);
      ctx.stroke();
      break;
    case "cross":
      ctx.beginPath();
      ctx.moveTo(-r * 0.5, -r * 0.5);
      ctx.lineTo(r * 0.5, r * 0.5);
      ctx.moveTo(r * 0.5, -r * 0.5);
      ctx.lineTo(-r * 0.5, r * 0.5);
      ctx.stroke();
      break;
    case "db":
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.6, r * 0.8, r * 0.28, 0, 0, 6.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.8, -r * 0.6);
      ctx.lineTo(-r * 0.8, r * 0.6);
      ctx.moveTo(r * 0.8, -r * 0.6);
      ctx.lineTo(r * 0.8, r * 0.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, r * 0.6, r * 0.8, r * 0.28, 0, 0, 3.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.8, r * 0.28, 0, 0, 3.15);
      ctx.stroke();
      break;
    case "table":
      ctx.strokeRect(-r, -r * 0.7, s, s * 0.7);
      ctx.beginPath();
      ctx.moveTo(-r, -r * 0.2);
      ctx.lineTo(r, -r * 0.2);
      ctx.moveTo(0, -r * 0.7);
      ctx.lineTo(0, r * 0.7);
      ctx.stroke();
      break;
    case "shield":
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.8, -r * 0.6);
      ctx.lineTo(r * 0.7, r * 0.2);
      ctx.quadraticCurveTo(0, r * 1.1, -r * 0.7, r * 0.2);
      ctx.lineTo(-r * 0.8, -r * 0.6);
      ctx.closePath();
      ctx.stroke();
      break;
    case "lock":
      ctx.strokeRect(-r * 0.6, -r * 0.1, s * 0.6, r * 0.9);
      ctx.beginPath();
      ctx.arc(0, -r * 0.1, r * 0.35, 3.14, 6.28);
      ctx.stroke();
      break;
    case "bell":
      ctx.beginPath();
      ctx.moveTo(-r * 0.7, r * 0.4);
      ctx.quadraticCurveTo(-r * 0.6, -r * 0.2, -r * 0.4, -r * 0.5);
      ctx.arc(0, -r * 0.5, r * 0.4, 3.14, 6.28);
      ctx.quadraticCurveTo(r * 0.6, -r * 0.2, r * 0.7, r * 0.4);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, r * 0.6, r * 0.15, 0, 6.3);
      ctx.fill();
      break;
    case "envelope":
      ctx.strokeRect(-r, -r * 0.6, s, s * 0.6);
      ctx.beginPath();
      ctx.moveTo(-r, -r * 0.6);
      ctx.lineTo(0, 0);
      ctx.lineTo(r, -r * 0.6);
      ctx.stroke();
      break;
    case "cell":
      ctx.strokeRect(-r, -r * 0.5, s, s * 0.5);
      ctx.fillRect(-r, -r * 0.5, s * 0.35, s * 0.5);
      break;
    case "rows":
      for (let i = 0; i < 3; i++) {
        ctx.fillRect(-r, -r * 0.6 + i * r * 0.5, s * (0.5 + 0.15 * i), r * 0.2);
      }
      break;
    case "star8":
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const rr = i % 2 ? r * 0.5 : r;
        const a = (i * Math.PI) / 8;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.stroke();
      break;
    case "crescent":
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.7, 5.6);
      ctx.arc(r * 0.35, -r * 0.1, r * 0.8, 5.2, 1.1, true);
      ctx.closePath();
      ctx.fill();
      break;
    case "arch":
      ctx.beginPath();
      ctx.moveTo(-r * 0.7, r);
      ctx.lineTo(-r * 0.7, -r * 0.1);
      ctx.arc(0, -r * 0.1, r * 0.7, 3.14, 6.28);
      ctx.lineTo(r * 0.7, r);
      ctx.stroke();
      break;
    case "book":
      ctx.strokeRect(-r, -r * 0.7, r, s * 0.7);
      ctx.strokeRect(0, -r * 0.7, r, s * 0.7);
      break;
    case "px":
      ctx.fillRect(-r * 0.5, -r * 0.5, r, r);
      break;
    case "heart":
      ctx.fillRect(-r * 0.6, -r * 0.5, r * 0.5, r * 0.5);
      ctx.fillRect(r * 0.1, -r * 0.5, r * 0.5, r * 0.5);
      ctx.fillRect(-r * 0.6, 0, r * 1.2, r * 0.4);
      ctx.fillRect(-r * 0.3, r * 0.4, r * 0.6, r * 0.3);
      break;
    case "pad":
      ctx.strokeRect(-r, -r * 0.5, s, s * 0.55);
      ctx.fillRect(-r * 0.7, -r * 0.2, r * 0.5, r * 0.15);
      ctx.fillRect(-r * 0.55, -r * 0.35, r * 0.2, r * 0.45);
      ctx.beginPath();
      ctx.arc(r * 0.45, -r * 0.1, r * 0.12, 0, 6.3);
      ctx.fill();
      break;
    case "car":
      ctx.fillRect(-r, -r * 0.3, s, r * 0.6);
      ctx.fillRect(-r * 0.5, -r * 0.7, r, r * 0.45);
      ctx.beginPath();
      ctx.arc(-r * 0.55, r * 0.35, r * 0.2, 0, 6.3);
      ctx.arc(r * 0.55, r * 0.35, r * 0.2, 0, 6.3);
      ctx.fill();
      break;
    case "sunrays":
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.35, 0, 6.3);
      ctx.fill();
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(
          Math.cos(i * 0.785) * r * 0.55,
          Math.sin(i * 0.785) * r * 0.55,
        );
        ctx.lineTo(Math.cos(i * 0.785) * r, Math.sin(i * 0.785) * r);
        ctx.stroke();
      }
      break;
    case "cursor":
      ctx.fillRect(-r * 0.15, -r * 0.5, r * 0.3, r);
      break;
    default:
      break;
  }
}

function backdrop(
  ctx: CanvasRenderingContext2D,
  kind: Cfg["backdrop"],
  w: number,
  h: number,
  tint: string,
  t: number,
) {
  if (!kind) return;
  ctx.save();
  ctx.fillStyle = `rgba(${tint},0.10)`;
  ctx.strokeStyle = `rgba(${tint},0.10)`;
  ctx.lineWidth = 1;
  if (kind === "mosque") {
    // Skyline of domes and minarets with a crescent over it.
    for (let i = 0; i < 7; i++) {
      const cx = ((i + 0.5) / 7) * w,
        bw = w / 8,
        bh = h * (0.14 + 0.05 * ((i * 5) % 3));
      ctx.fillRect(cx - bw / 2, h - bh, bw, bh);
      ctx.beginPath();
      ctx.arc(cx, h - bh, bw * 0.42, 3.14, 6.28);
      ctx.fill();
      if (i % 2 === 0) {
        ctx.fillRect(cx + bw * 0.55, h - bh * 2.1, bw * 0.08, bh * 2.1);
        ctx.beginPath();
        ctx.moveTo(cx + bw * 0.5, h - bh * 2.1);
        ctx.lineTo(cx + bw * 0.59, h - bh * 2.5);
        ctx.lineTo(cx + bw * 0.68, h - bh * 2.1);
        ctx.fill();
      }
    }
    ctx.fillStyle = `rgba(${tint},0.22)`;
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.2, 46, 0.7, 5.6);
    ctx.arc(w * 0.82 + 18, h * 0.2 - 6, 38, 5.2, 1.1, true);
    ctx.fill();
  } else if (kind === "bridge") {
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(((i + 0.5) / 5) * w, h * 0.92, w / 12, 3.14, 6.28);
      ctx.stroke();
    }
    ctx.fillRect(0, h * 0.84, w, 3);
  } else if (kind === "sunset") {
    const g = ctx.createRadialGradient(
      w * 0.82,
      h * 0.62,
      0,
      w * 0.82,
      h * 0.62,
      h * 0.5,
    );
    g.addColorStop(0, `rgba(${tint},0.35)`);
    g.addColorStop(1, `rgba(${tint},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = `rgba(${tint},0.5)`;
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.62, 34, 0, 6.3);
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.1 + i * w * 0.16, h);
      ctx.lineTo(w * 0.5 + (i - 2.5) * w * 0.04, h * 0.66);
      ctx.stroke();
    }
  } else if (kind === "grid") {
    const step = 64,
      off = (t / 60) % step;
    for (let x = -off; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = -off; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else if (kind === "rows") {
    for (let y = 40; y < h; y += 56) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

(Object.keys(THEMES) as Theme[]).forEach((k) => {
  THEMES[k].tint = ACCENT[k];
});

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export default function ProjectScene({
  theme,
  on,
  fade = 1,
  origin,
}: {
  theme?: Theme;
  on: boolean;
  /** 0 to 1: dims the background as the text below the projects scrolls in. */
  fade?: number;
  /** Where the burst starts: the centre of the project picture. */
  origin?: () => { x: number; y: number } | null;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({
    theme: undefined as Theme | undefined,
    parts: [] as P[],
    ring: 0,
    ox: 0,
    oy: 0,
    on: false,
    reduced: false,
  });

  // Keeps the page's other background out of the way while a project scene is showing.
  const originRef = useRef(origin);
  useEffect(() => {
    originRef.current = origin;
  }, [origin]);

  useEffect(() => {
    document.documentElement.dataset.scene = on ? "on" : "";
    state.current.on = on;
    return () => {
      document.documentElement.dataset.scene = "";
    };
  }, [on]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const S = state.current;
    S.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(pointer: coarse)").matches;
    let w = 0,
      h = 0,
      raf = 0,
      last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (cfg: Cfg, burst: boolean): P => {
      const s = rnd(cfg.size[0], cfg.size[1]);
      const ang = rnd(0, 6.283),
        sp = burst ? rnd(14, 40) : 0;
      return {
        x: burst ? S.ox : rnd(0, w),
        y: burst ? S.oy : rnd(0, h),
        bx: Math.cos(ang) * sp,
        by: Math.sin(ang) * sp,
        rot: rnd(-0.5, 0.5),
        vr: rnd(-0.02, 0.02),
        s,
        item: cfg.items[Math.floor(rnd(0, cfg.items.length))],
        color: cfg.colors[Math.floor(rnd(0, cfg.colors.length))],
        a: 0,
        max: rnd(0.28, 0.6),
        dying: false,
        sway: rnd(0.4, 1.4),
        ph: rnd(0, 6.28),
      };
    };

    const swap = (next: Theme, burst: boolean) => {
      const cfg = THEMES[next];
      S.parts.forEach((p) => (p.dying = true));
      if (burst) {
        const o = originRef.current?.();
        S.ox = o?.x ?? w * 0.5;
        S.oy = o?.y ?? h * 0.42;
        S.ring = performance.now();
      }
      const n = mobile ? 52 : 110;
      for (let i = 0; i < n; i++) S.parts.push(spawn(cfg, burst));
      S.theme = next;
    };

    const draw = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const cfg = S.theme ? THEMES[S.theme] : undefined;
      if (!cfg) return;
      const wash = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        0,
        w * 0.5,
        h * 0.45,
        Math.max(w, h) * 0.7,
      );
      wash.addColorStop(0, `rgba(${cfg.tint},0.55)`);
      wash.addColorStop(1, `rgba(${cfg.tint},0.3)`);
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);
      backdrop(ctx, cfg.backdrop, w, h, cfg.tint, now);

      const age = now - S.ring;
      if (S.ring && age < 900) {
        const k = Math.max(0, age) / 900;
        ctx.strokeStyle = `rgba(${cfg.tint},${0.6 * (1 - k)})`;
        ctx.lineWidth = 6 * (1 - k) + 1;
        ctx.beginPath();
        ctx.arc(S.ox, S.oy, k * Math.max(w, h) * 0.9, 0, 6.3);
        ctx.stroke();
        const f = ctx.createRadialGradient(S.ox, S.oy, 0, S.ox, S.oy, 300);
        f.addColorStop(0, `rgba(${cfg.tint},${0.5 * (1 - k)})`);
        f.addColorStop(1, `rgba(${cfg.tint},0)`);
        ctx.fillStyle = f;
        ctx.fillRect(0, 0, w, h);
      }

      const alive: P[] = [];
      for (const p of S.parts) {
        const pc = THEMES[S.theme!];
        p.a = p.dying ? p.a - 0.05 * dt : Math.min(p.max, p.a + 0.04 * dt);
        if (p.a <= 0 && p.dying) continue;
        const decay = Math.pow(0.968, dt);
        p.bx *= decay;
        p.by *= decay;
        const drift =
          pc.motion === "fall" ? 1.1 : pc.motion === "rise" ? -0.8 : 0;
        p.ph += 0.02 * dt;
        p.x +=
          (p.bx +
            Math.sin(p.ph) * 0.5 * p.sway +
            (pc.motion === "float" ? Math.cos(p.ph * 0.7) * 0.4 : 0)) *
          dt;
        p.y +=
          (p.by +
            drift * (p.s / 30) +
            (pc.motion === "float" ? Math.sin(p.ph * 0.6) * 0.4 : 0)) *
          dt;
        p.rot += p.vr * dt;
        if (!p.dying && Math.abs(p.bx) + Math.abs(p.by) < 2) {
          if (p.y > h + 60) p.y = -60;
          else if (p.y < -60) p.y = h + 60;
          if (p.x > w + 60) p.x = -60;
          else if (p.x < -60) p.x = w + 60;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.a) * (w < 640 ? 0.55 : 1);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        if (p.item.startsWith("@key:")) {
          const label = p.item.slice(5);
          ctx.lineWidth = 2;
          ctx.strokeRect(-p.s * 0.6, -p.s * 0.4, p.s * 1.2, p.s * 0.8);
          ctx.font = pc.font.replace("{s}", String(Math.round(p.s * 0.34)));
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, 0, 1);
        } else if (p.item.startsWith("@")) {
          shape(ctx, p.item.slice(1), p.s, p.color);
        } else {
          ctx.font = pc.font.replace("{s}", String(Math.round(p.s)));
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.item, 0, 0);
        }
        ctx.restore();
        alive.push(p);
      }
      S.parts = alive;
    };

    const loop = () => {
      const now = performance.now();
      raf = requestAnimationFrame(loop);
      if (!S.on) return;
      if (now - last < 33) return;
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      draw(now, dt);
    };

    resize();
    window.addEventListener("resize", resize);
    const initial = ref.current?.dataset.theme as Theme | undefined;
    if (initial) swap(initial, false);
    (
      canvas as HTMLCanvasElement & { __swap?: (t: Theme, b: boolean) => void }
    ).__swap = swap;
    if (S.reduced) {
      // One still frame per theme, no motion or burst.
      S.parts.forEach((p) => (p.a = p.max));
      draw(0, 0);
    } else {
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // A new project on screen: burst into its theme.
  useEffect(() => {
    const canvas = ref.current as
      | (HTMLCanvasElement & { __swap?: (t: Theme, b: boolean) => void })
      | null;
    if (!canvas || !theme || state.current.theme === theme) return;
    canvas.__swap?.(
      theme,
      !state.current.reduced && state.current.theme !== undefined,
    );
    if (state.current.reduced) {
      state.current.parts.forEach((p) => (p.a = p.dying ? 0 : p.max));
      state.current.parts = state.current.parts.filter((p) => !p.dying);
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // redraw the still frame
        window.dispatchEvent(new Event("resize"));
      }
    }
  }, [theme]);

  return (
    <canvas
      ref={ref}
      data-theme={theme}
      aria-hidden="true"
      className="scene-canvas pointer-events-none fixed inset-0 -z-10 size-full transition-opacity duration-300"
      style={{ opacity: on ? fade : 0 }}
    />
  );
}
