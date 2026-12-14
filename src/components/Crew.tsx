"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Four original characters drawn for this page: two anime-style (Mika, Nori)
 * and two gaming-style (Vex, Bolt). They are not based on any existing
 * character, game or show. Their eyes follow the pointer, they bob and blink
 * on their own, and clicking one makes it hop and say a line.
 */

const SKIN = "#f1c9a5";
const INK = "#0e0d0b";

type Member = { name: string; line: string; delay: string; art: ReactNode };

const Eye = ({ cx, cy, r = 6 }: { cx: number; cy: number; r?: number }) => (
  <g className="crew-blink" style={{ transformOrigin: `${cx}px ${cy}px` }}>
    <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.2} fill="#fff" />
    <g className="crew-pupil">
      <ellipse cx={cx} cy={cy + 0.5} rx={r * 0.6} ry={r * 0.8} fill={INK} />
      <circle cx={cx - r * 0.2} cy={cy - r * 0.3} r={r * 0.22} fill="#fff" />
    </g>
  </g>
);

const members: Member[] = [
  {
    name: "Mika",
    line: "Yazan's projects are in the box above. Scroll it sideways.",
    delay: "0s",
    art: (
      <>
        {/* sword on the back */}
        <rect x="78" y="40" width="7" height="86" rx="3" fill="#b8c4cc" transform="rotate(14 80 80)" />
        <rect x="76" y="108" width="11" height="14" rx="2" fill="#8a5a3c" transform="rotate(14 80 80)" />
        {/* ponytail */}
        <g className="crew-sway" style={{ transformOrigin: "78px 46px" }}>
          <path d="M78 44c22 2 28 22 20 46-6-14-10-20-22-26z" fill="#3a2a4a" />
        </g>
        {/* legs */}
        <rect x="46" y="118" width="12" height="30" rx="5" fill="#2a2a36" />
        <rect x="62" y="118" width="12" height="30" rx="5" fill="#2a2a36" />
        <rect x="43" y="142" width="18" height="8" rx="4" fill="#efe9df" />
        <rect x="59" y="142" width="18" height="8" rx="4" fill="#efe9df" />
        {/* torso */}
        <path d="M38 90h44l4 32H34z" fill="#ff6a3d" />
        <rect x="34" y="108" width="52" height="7" fill="#0e0d0b" opacity=".35" />
        {/* arms */}
        <rect x="26" y="92" width="11" height="28" rx="5" fill="#ff6a3d" />
        <rect x="83" y="92" width="11" height="28" rx="5" fill="#ff6a3d" />
        <circle cx="31" cy="122" r="5" fill={SKIN} />
        <circle cx="89" cy="122" r="5" fill={SKIN} />
        {/* scarf */}
        <path d="M42 84h36v10H42z" fill="#efe9df" />
        <g className="crew-sway" style={{ transformOrigin: "44px 92px" }}>
          <path d="M44 90l-14 22 10 2 10-18z" fill="#efe9df" />
        </g>
        {/* head */}
        <circle cx="60" cy="62" r="26" fill={SKIN} />
        <path d="M34 62c-2-24 14-36 28-36 18 0 30 14 26 36-4-12-10-18-18-20-8 6-24 8-36 20z" fill="#3a2a4a" />
        <Eye cx={51} cy={64} />
        <Eye cx={69} cy={64} />
        <ellipse cx="44" cy="74" rx="4" ry="2.4" fill="#ff8f6b" opacity=".6" />
        <ellipse cx="76" cy="74" rx="4" ry="2.4" fill="#ff8f6b" opacity=".6" />
        <path d="M56 77q4 3 8 0" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Nori",
    line: "He cleans data. I just float orbs. Teamwork.",
    delay: "0.6s",
    art: (
      <>
        {/* floating orb */}
        <g className="crew-float">
          <circle cx="100" cy="58" r="14" fill="#f3b45a" opacity=".25" />
          <circle cx="100" cy="58" r="8" fill="#f3b45a" />
          <circle cx="97" cy="55" r="2.4" fill="#fff" />
        </g>
        {/* robe */}
        <path d="M36 150L44 92h32l8 58z" fill="#2f9e87" />
        <path d="M60 92v58" stroke="#1d6b5b" strokeWidth="2" />
        <rect x="42" y="118" width="36" height="6" fill="#f3b45a" />
        <rect x="26" y="94" width="11" height="30" rx="5" fill="#2f9e87" />
        <rect x="83" y="94" width="11" height="30" rx="5" fill="#2f9e87" />
        <circle cx="31" cy="126" r="5" fill={SKIN} />
        <circle cx="89" cy="126" r="5" fill={SKIN} />
        {/* head */}
        <circle cx="60" cy="68" r="24" fill={SKIN} />
        <path d="M36 66c0-14 10-24 24-24s24 10 24 24c-6-6-14-10-24-10s-18 4-24 10z" fill="#d7a86e" />
        <Eye cx={52} cy={70} r={5} />
        <Eye cx={68} cy={70} r={5} />
        {/* round glasses */}
        <circle cx="52" cy="70" r="9" fill="none" stroke={INK} strokeWidth="1.8" />
        <circle cx="68" cy="70" r="9" fill="none" stroke={INK} strokeWidth="1.8" />
        <path d="M61 70h-2" stroke={INK} strokeWidth="1.8" />
        <path d="M56 82q4 3 8 0" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        {/* hat */}
        <ellipse cx="60" cy="48" rx="34" ry="8" fill="#1d6b5b" />
        <path d="M34 48c4-6 16-38 26-38s22 32 26 38z" fill="#2f9e87" />
        <rect x="38" y="42" width="44" height="6" fill="#f3b45a" />
        <path d="M60 24l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6-5-2.8-5 2.8 1.2-5.6-4.2-3.8 5.6-.6z" fill="#f3b45a" />
      </>
    ),
  },
  {
    name: "Vex",
    line: "Tests pass. CI is green. Ship it.",
    delay: "1.2s",
    art: (
      <>
        {/* legs */}
        <rect x="44" y="116" width="14" height="32" rx="4" fill="#3a4350" />
        <rect x="62" y="116" width="14" height="32" rx="4" fill="#3a4350" />
        <rect x="41" y="141" width="20" height="9" rx="3" fill="#252b34" />
        <rect x="59" y="141" width="20" height="9" rx="3" fill="#252b34" />
        {/* torso armour */}
        <path d="M36 88h48l4 32H32z" fill="#4a5564" />
        <rect x="48" y="96" width="24" height="14" rx="3" fill="#252b34" />
        <circle cx="60" cy="103" r="3" fill="#7ee0c0" />
        {/* shoulder pads */}
        <rect x="22" y="84" width="20" height="16" rx="6" fill="#f3b45a" />
        <rect x="78" y="84" width="20" height="16" rx="6" fill="#f3b45a" />
        {/* arms and blaster */}
        <rect x="24" y="98" width="12" height="26" rx="5" fill="#4a5564" />
        <rect x="84" y="98" width="12" height="22" rx="5" fill="#4a5564" />
        <rect x="88" y="112" width="26" height="9" rx="3" fill="#252b34" />
        <rect x="108" y="109" width="8" height="4" rx="1" fill="#7ee0c0" />
        {/* helmet */}
        <rect x="34" y="34" width="52" height="54" rx="22" fill="#4a5564" />
        <rect x="42" y="52" width="36" height="20" rx="9" fill="#0e0d0b" />
        <g className="crew-visor">
          <rect x="44" y="54" width="32" height="16" rx="7" fill="#1f4d44" />
          <g className="crew-blink" style={{ transformOrigin: "60px 62px" }}>
            <g className="crew-pupil">
              <ellipse cx="54" cy="62" rx="3.4" ry="4.6" fill="#7ee0c0" />
              <ellipse cx="66" cy="62" rx="3.4" ry="4.6" fill="#7ee0c0" />
            </g>
          </g>
        </g>
        <rect x="56" y="34" width="8" height="12" rx="3" fill="#f3b45a" />
      </>
    ),
  },
  {
    name: "Bolt",
    line: "Beep. Please email Yazan.",
    delay: "1.8s",
    art: (
      <>
        {/* antenna with a heart */}
        <path d="M60 36V22" stroke="#9aa6b2" strokeWidth="3" strokeLinecap="round" />
        <g className="crew-sway" style={{ transformOrigin: "60px 22px" }}>
          <path d="M60 24c-9-8-14-14-8-19 4-3 8-1 8 3 0-4 4-6 8-3 6 5 1 11-8 19z" fill="#ff6a3d" />
        </g>
        {/* legs */}
        <rect x="46" y="120" width="12" height="28" rx="3" fill="#9aa6b2" />
        <rect x="62" y="120" width="12" height="28" rx="3" fill="#9aa6b2" />
        <rect x="42" y="142" width="20" height="8" rx="3" fill="#6b7783" />
        <rect x="58" y="142" width="20" height="8" rx="3" fill="#6b7783" />
        {/* arms */}
        <rect x="24" y="92" width="10" height="30" rx="5" fill="#9aa6b2" />
        <rect x="86" y="92" width="10" height="30" rx="5" fill="#9aa6b2" />
        <circle cx="29" cy="124" r="6" fill="#6b7783" />
        <circle cx="91" cy="124" r="6" fill="#6b7783" />
        {/* body */}
        <rect x="34" y="88" width="52" height="36" rx="8" fill="#c9d2da" />
        <rect x="44" y="96" width="32" height="20" rx="4" fill="#0e0d0b" />
        <path d="M48 106h8l3-6 4 11 3-5h6" stroke="#7ee0c0" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* head */}
        <rect x="30" y="36" width="60" height="48" rx="14" fill="#c9d2da" />
        <rect x="38" y="46" width="44" height="28" rx="10" fill="#0e0d0b" />
        <g>
          <circle cx="50" cy="60" r="8" fill="#1f4d44" />
          <circle cx="70" cy="60" r="8" fill="#1f4d44" />
          <g className="crew-blink" style={{ transformOrigin: "60px 60px" }}>
            <g className="crew-pupil">
              <circle cx="50" cy="60" r="4.4" fill="#7ee0c0" />
              <circle cx="70" cy="60" r="4.4" fill="#7ee0c0" />
            </g>
          </g>
        </g>
        <rect x="24" y="54" width="6" height="14" rx="3" fill="#9aa6b2" />
        <rect x="90" y="54" width="6" height="14" rx="3" fill="#9aa6b2" />
      </>
    ),
  },
];

export default function Crew() {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [said, setSaid] = useState<number | null>(null);
  const [hop, setHop] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Eyes follow the pointer (fine pointers, motion allowed).
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const update = () => {
      raf = 0;
      refs.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height * 0.4);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 180);
        el.style.setProperty("--ex", String((dx / d) * k));
        el.style.setProperty("--ey", String((dy / d) * k));
      });
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const click = (i: number) => {
    setSaid(i);
    setHop(null);
    requestAnimationFrame(() => setHop(i));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSaid(null);
      setHop(null);
    }, 3800);
  };

  return (
    <div className="crew relative">
      <p className="sr-only" aria-live="polite">
        {said !== null ? `${members[said].name} says: ${members[said].line}` : ""}
      </p>
      <ul className="flex items-end justify-center gap-1 sm:gap-3">
        {members.map((m, i) => (
          <li key={m.name} className="relative">
            <div
              aria-hidden="true"
              data-open={said === i}
              data-edge={i === 0 ? "start" : i === members.length - 1 ? "end" : undefined}
              className="crew-bubble pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 w-44 rounded-xl bg-foreground px-3 py-2 text-center text-xs font-medium text-background"
            >
              {m.line}
            </div>
            <button
              type="button"
              ref={(el) => {
                refs.current[i] = el;
              }}
              onClick={() => click(i)}
              aria-label={`${m.name}, a character drawn for this site. Press to hear what they say.`}
              className="crew-btn group block"
            >
              <svg
                viewBox="0 0 120 160"
                width="120"
                height="160"
                aria-hidden="true"
                className={`crew-bob h-28 w-auto sm:h-44 ${hop === i ? "crew-hop" : ""}`}
                style={{ animationDelay: m.delay }}
              >
                <ellipse cx="60" cy="152" rx="30" ry="4" fill="#000" opacity=".35" />
                {m.art}
              </svg>
              <span className="mt-1 block text-center font-mono text-[11px] text-muted transition-colors group-hover:text-foreground">
                {m.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
