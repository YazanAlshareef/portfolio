"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { finalStills } from "@/data/life";
import type { Scene3D } from "./scene";

const VIEWS = [
  ["angle", "Angle"],
  ["top", "Top"],
  ["front", "Fingers"],
  ["right", "Right"],
  ["left", "Left"],
  ["back", "Back"],
] as const;

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Interactive 3D model. The 3D library loads only when this scrolls near the
 * screen. Without WebGL it falls back to still renders.
 */
export default function Viewer() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene3D | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "fallback">("idle");
  const [view, setView] = useState("angle");
  const [hand, setHand] = useState(true);
  const [spin, setSpin] = useState(true);
  const [still, setStill] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let dead = false;
    let ro: ResizeObserver | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        scene.current?.setVisible(e.isIntersecting);
        if (!e.isIntersecting || scene.current || dead) return;
        if (!hasWebGL()) {
          setState("fallback");
          return;
        }
        setState("loading");
        import("./scene")
          .then(({ createScene }) => {
            if (dead || !canvas.current) return;
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            scene.current = createScene(canvas.current, {
              style: "realistic",
              hand: true,
              view: "angle",
              interactive: true,
              autoRotate: true,
              reduced,
              bg: null,
            });
            ro = new ResizeObserver(() => scene.current?.resize());
            ro.observe(canvas.current);
            setState("ready");
          })
          .catch(() => !dead && setState("fallback"));
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      dead = true;
      io.disconnect();
      ro?.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const pick = (v: string) => {
    setView(v);
    scene.current?.setView(v);
    setSpin(false);
  };

  if (state === "fallback") {
    const s = finalStills[still];
    return (
      <div>
        <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(min-width:768px) 60vw, 95vw" className="w-full rounded-2xl border border-line" />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Rendered views">
          {finalStills.map((f, i) => (
            <button key={f.src} onClick={() => setStill(i)} aria-pressed={i === still} className={`btn text-sm ${i === still ? "btn-accent" : ""}`}>
              {f.caption}
            </button>
          ))}
        </div>
        <p className="mt-2 font-mono text-xs text-muted">3D is not available on this device, so these are still renders of the model.</p>
      </div>
    );
  }

  return (
    <div>
      <div ref={box} className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-[#0e0d0b] sm:aspect-[16/10]">
        {state !== "ready" && (
          <Image src={finalStills[0].src} alt="" width={finalStills[0].w} height={finalStills[0].h} sizes="(min-width:768px) 60vw, 95vw" className="absolute inset-0 h-full w-full object-cover" priority={false} />
        )}
        <canvas
          ref={canvas}
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${state === "ready" ? "opacity-100" : "opacity-0"}`}
          role="img"
          aria-label="Interactive 3D model of the mouse. Drag to rotate, or use the arrow keys when focused."
        />
        {state === "loading" && (
          <p className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 font-mono text-xs text-white">Loading 3D model</p>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="3D model controls">
        {VIEWS.map(([k, label]) => (
          <button key={k} onClick={() => pick(k)} aria-pressed={view === k && !spin} className={`btn text-sm ${view === k && !spin ? "btn-accent" : ""}`}>
            {label}
          </button>
        ))}
        <button
          onClick={() => {
            setHand((h) => {
              scene.current?.setHand(!h);
              return !h;
            });
          }}
          aria-pressed={hand}
          className={`btn text-sm ${hand ? "btn-accent" : ""}`}
        >
          Hand
        </button>
        <button
          onClick={() => {
            setSpin((s) => {
              scene.current?.setAutoRotate(!s);
              return !s;
            });
          }}
          aria-pressed={spin}
          className={`btn text-sm ${spin ? "btn-accent" : ""}`}
        >
          Spin
        </button>
      </div>
      <p className="mt-2 font-mono text-xs text-muted">3D model rebuilt from my sketches and photos. Proportions are approximate, not measured.</p>
    </div>
  );
}
