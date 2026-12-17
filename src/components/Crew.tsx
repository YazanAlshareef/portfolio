"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Five characters drawn for this page, in anime and shooter-game styles. Their
 * eyes follow the pointer, they bob and blink on their own, and clicking one
 * makes it hop and say a line.
 */

const INK = "#0e0d0b";

type Member = {
  name: string;
  role: string;
  line: string;
  delay: string;
  art: ReactNode;
};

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
    name: "Y",
    role: "builds",
    line: "Ship it first. Argue about naming later.",
    delay: "0s",
    art: (
      <>
        {/* legs */}
        <rect x="47" y="118" width="12" height="30" rx="5" fill="#3b4a6b" />
        <rect x="63" y="118" width="12" height="30" rx="5" fill="#3b4a6b" />
        <rect x="43" y="142" width="19" height="8" rx="4" fill="#8a5a3c" />
        <rect x="60" y="142" width="19" height="8" rx="4" fill="#8a5a3c" />
        {/* open vest over a bare chest, like a deckhand */}
        <path d="M38 90h46l4 32H34z" fill="#f1c9a5" />
        <path d="M38 90h14l6 32H34zM70 90h14l4 32H64z" fill="#c8402e" />
        <rect x="34" y="112" width="54" height="6" fill="#efe9df" />
        {/* left arm raised with a wrench */}
        <g className="crew-sway" style={{ transformOrigin: "90px 96px" }}>
          <rect
            x="86"
            y="70"
            width="10"
            height="30"
            rx="5"
            fill="#f1c9a5"
            transform="rotate(24 91 96)"
          />
          <rect
            x="100"
            y="36"
            width="6"
            height="40"
            rx="3"
            fill="#9aa6b2"
            transform="rotate(24 103 56)"
          />
          <circle
            cx="110"
            cy="38"
            r="8"
            fill="none"
            stroke="#9aa6b2"
            strokeWidth="5"
          />
        </g>
        <rect x="24" y="92" width="11" height="28" rx="5" fill="#f1c9a5" />
        {/* head */}
        <circle cx="60" cy="64" r="25" fill="#f1c9a5" />
        <path
          d="M36 62c2-18 14-26 24-26s22 8 24 26c-8-8-14-10-24-10s-16 2-24 10z"
          fill="#17120f"
        />
        {/* wide straw hat */}
        <ellipse cx="60" cy="46" rx="46" ry="10" fill="#e9c46a" />
        <path d="M36 46c0-26 48-26 48 0z" fill="#f0d27f" />
        <rect x="36" y="38" width="48" height="6" fill="#c8402e" />
        <Eye cx={52} cy={66} r={4.6} />
        <Eye cx={68} cy={66} r={4.6} />
        <path d="M66 72l6 5M67 76l5 2" stroke="#a5503c" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M48 78q12 12 24 0z"
          fill="#fff"
          stroke="#17120f"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    name: "A",
    role: "prompts",
    line: "Say it precisely. The model listens. Mostly.",
    delay: "0.45s",
    art: (
      <>
        <rect x="47" y="118" width="12" height="30" rx="5" fill="#1b1d26" />
        <rect x="63" y="118" width="12" height="30" rx="5" fill="#1b1d26" />
        <rect x="43" y="142" width="19" height="8" rx="4" fill="#efe9df" />
        <rect x="60" y="142" width="19" height="8" rx="4" fill="#efe9df" />
        {/* high-collar dark jacket */}
        <path d="M36 88h48l6 34H30z" fill="#232634" />
        <path d="M48 88l12 14 12-14" fill="#0e0d0b" />
        <rect x="26" y="92" width="11" height="28" rx="5" fill="#232634" />
        <rect x="83" y="92" width="11" height="28" rx="5" fill="#232634" />
        <circle cx="31" cy="122" r="5" fill="#f1c9a5" />
        {/* glowing prompt orb in the raised hand */}
        <g className="crew-sway" style={{ transformOrigin: "89px 118px" }}>
          <circle cx="92" cy="104" r="12" fill="#7ee0c0" opacity=".25" />
          <circle
            cx="92"
            cy="104"
            r="8"
            fill="#0e0d0b"
            stroke="#7ee0c0"
            strokeWidth="2"
          />
          <path
            d="M88 102l3 2-3 2M93 107h4"
            stroke="#7ee0c0"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="89" cy="121" r="5" fill="#f1c9a5" />
        </g>
        {/* head, spiky silver hair and a glowing visor band */}
        <circle cx="60" cy="64" r="25" fill="#f1c9a5" />
        <path
          d="M34 62L30 36l14 10 6-14 10 12 10-12 6 14 14-10-4 26c-6-12-14-16-26-16s-20 4-26 16z"
          fill="#f5f8ff"
        />
        <rect x="33" y="54" width="54" height="17" rx="8" fill="#0b0b12" />
        <g className="crew-visor">
          <path d="M38 69h44" stroke="#7ec8ff" strokeWidth="1.6" opacity=".8" />
          <circle cx="60" cy="62" r="2" fill="#7ec8ff" opacity=".7" />
        </g>
        <path
          d="M52 78q8 5 16 0"
          stroke="#17120f"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    name: "Z",
    role: "tests",
    line: "Tests pass. Hold the line.",
    delay: "0.9s",
    art: (
      <>
        <rect x="45" y="118" width="14" height="30" rx="5" fill="#2b3340" />
        <rect x="63" y="118" width="14" height="30" rx="5" fill="#2b3340" />
        <rect x="41" y="142" width="21" height="8" rx="3" fill="#0e0d0b" />
        <rect x="60" y="142" width="21" height="8" rx="3" fill="#0e0d0b" />
        {/* dark tactical armour with cyan trim */}
        <path d="M32 88h56l4 32H28z" fill="#3a4658" />
        <path d="M44 92h32v8H44z" fill="#2b3340" />
        <path d="M60 98l7 8-7 8-7-8z" fill="#46d6ff" />
        <rect x="22" y="86" width="16" height="14" rx="6" fill="#2b3340" />
        <rect x="82" y="86" width="16" height="14" rx="6" fill="#2b3340" />
        <rect x="24" y="98" width="11" height="24" rx="5" fill="#3a4658" />
        {/* glowing cybernetic arm holding a shield with a tick */}
        <rect x="85" y="98" width="11" height="24" rx="5" fill="#46d6ff" />
        <path d="M88 102v16M93 104v14" stroke="#0e0d0b" strokeWidth="1.4" />
        <g className="crew-sway" style={{ transformOrigin: "100px 110px" }}>
          <path
            d="M92 84h22v24c0 12-6 20-11 24-5-4-11-12-11-24z"
            fill="#46d6ff"
            opacity=".28"
            stroke="#46d6ff"
            strokeWidth="2.5"
          />
          <path
            d="M97 106l5 5 9-11"
            stroke="#46d6ff"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {/* head: short dark hair, beard, glowing eye */}
        <circle cx="60" cy="62" r="24" fill="#e7bb94" />
        <path d="M36 58c0-18 10-26 24-26s24 8 24 26c-6-7-12-10-24-10s-18 3-24 10z" fill="#1b1612" />
        <path d="M38 66c2 16 10 24 22 24s20-8 22-24c-4 6-10 8-22 8s-18-2-22-8z" fill="#1b1612" />
        <path d="M52 76q8 4 16 0" stroke="#e7bb94" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <Eye cx={51} cy={62} r={4} />
        <g>
          <circle cx="70" cy="62" r="5.4" fill="#0e0d0b" />
          <circle cx="70" cy="62" r="3" fill="#46d6ff" />
        </g>
        <path d="M34 54h52" stroke="#46d6ff" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "A",
    role: "cleans data",
    line: "Nulls, duplicates, odd dates. I tidy them all.",
    delay: "1.35s",
    art: (
      <>
        <rect x="47" y="118" width="12" height="30" rx="5" fill="#2a1f45" />
        <rect x="63" y="118" width="12" height="30" rx="5" fill="#2a1f45" />
        <rect x="43" y="142" width="19" height="8" rx="4" fill="#0e0d0b" />
        <rect x="60" y="142" width="19" height="8" rx="4" fill="#0e0d0b" />
        {/* hoodie */}
        <path d="M30 90q30-12 60 0l6 32H24z" fill="#4c2a85" />
        <rect x="22" y="92" width="11" height="28" rx="5" fill="#4c2a85" />
        <rect x="87" y="92" width="11" height="28" rx="5" fill="#4c2a85" />
        {/* floating table of rows */}
        <g className="crew-sway" style={{ transformOrigin: "100px 90px" }}>
          <rect
            x="88"
            y="70"
            width="28"
            height="22"
            rx="3"
            fill="#0e0d0b"
            stroke="#c084fc"
            strokeWidth="1.5"
          />
          <path
            d="M88 77h28M88 84h28M98 70v22"
            stroke="#c084fc"
            strokeWidth="1"
          />
          <circle cx="107" cy="88" r="2" fill="#7ee0c0" />
        </g>
        {/* hood, face, headphones and glasses */}
        <path
          d="M32 66c0-24 12-34 28-34s28 10 28 34c0 8-4 16-6 20H38c-2-4-6-12-6-20z"
          fill="#4c2a85"
        />
        <circle cx="60" cy="66" r="19" fill="#f1c9a5" />
        <path
          d="M31 66a29 29 0 0 1 58 0"
          fill="none"
          stroke="#0e0d0b"
          strokeWidth="5"
        />
        <rect x="27" y="62" width="9" height="16" rx="4" fill="#c084fc" />
        <rect x="84" y="62" width="9" height="16" rx="4" fill="#c084fc" />
        <rect
          x="42"
          y="59"
          width="15"
          height="12"
          rx="4"
          fill="#0e0d0b"
          opacity=".55"
          stroke="#0e0d0b"
          strokeWidth="2"
        />
        <rect
          x="63"
          y="59"
          width="15"
          height="12"
          rx="4"
          fill="#0e0d0b"
          opacity=".55"
          stroke="#0e0d0b"
          strokeWidth="2"
        />
        <Eye cx={49.5} cy={65} r={3.6} />
        <Eye cx={70.5} cy={65} r={3.6} />
        <path
          d="M54 78q6 4 12 0"
          stroke="#17120f"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    name: "N",
    role: "ships quietly",
    line: "Open to internships. Say hi, I will not bite.",
    delay: "1.8s",
    art: (
      <>
        <rect x="46" y="118" width="12" height="30" rx="5" fill="#16181d" />
        <rect x="64" y="118" width="12" height="30" rx="5" fill="#16181d" />
        <rect x="42" y="142" width="20" height="8" rx="3" fill="#0b0b0e" />
        <rect x="60" y="142" width="20" height="8" rx="3" fill="#0b0b0e" />
        {/* hoodie and a tactical vest */}
        <path d="M30 90q30-12 60 0l6 32H24z" fill="#23262d" />
        <path d="M42 92h36l2 26H40z" fill="#16181d" />
        <rect x="50" y="100" width="20" height="5" fill="#3a3f49" />
        <rect x="22" y="92" width="11" height="28" rx="5" fill="#23262d" />
        <rect x="87" y="92" width="11" height="28" rx="5" fill="#23262d" />
        {/* a sign held up */}
        <g className="crew-sway" style={{ transformOrigin: "20px 108px" }}>
          <rect x="1" y="62" width="36" height="24" rx="3" fill="#efe9df" stroke="#0e0d0b" strokeWidth="2" />
          <text x="19" y="73" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0e0d0b" fontFamily="ui-sans-serif, system-ui">OPEN</text>
          <text x="19" y="82" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#c8402e" fontFamily="ui-sans-serif, system-ui">TO WORK</text>
          <rect x="18" y="86" width="3" height="22" fill="#8a5a3c" />
          <circle cx="19.5" cy="108" r="5" fill="#23262d" />
        </g>
        {/* hood, bone-white skull mask, dark eye band */}
        <path d="M32 66c0-24 12-36 28-36s28 12 28 36c0 8-4 18-6 22H38c-2-4-6-14-6-22z" fill="#16181d" />
        <rect x="38" y="52" width="44" height="16" rx="7" fill="#0b0b0e" />
        <path d="M40 68h40l-2 14q-18 10-36 0z" fill="#ecebe4" />
        <path d="M44 74h32M50 70v10M60 70v12M70 70v10" stroke="#16181d" strokeWidth="2" />
        <g className="crew-visor">
          <g className="crew-blink" style={{ transformOrigin: "60px 60px" }}>
            <g className="crew-pupil">
              <ellipse cx="51" cy="60" rx="4" ry="3" fill="#efe9df" />
              <ellipse cx="69" cy="60" rx="4" ry="3" fill="#efe9df" />
            </g>
          </g>
        </g>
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
        {said !== null
          ? `${members[said].name} says: ${members[said].line}`
          : ""}
      </p>
      <ul className="flex items-end justify-center gap-1 sm:gap-3">
        {members.map((m, i) => (
          <li key={m.name} className="relative">
            <div
              aria-hidden="true"
              data-open={said === i}
              data-edge={
                i === 0 ? "start" : i === members.length - 1 ? "end" : undefined
              }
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
              aria-label={`${m.name}, ${m.role}. Press to hear what they say.`}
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
                <ellipse
                  cx="60"
                  cy="152"
                  rx="30"
                  ry="4"
                  fill="#000"
                  opacity=".35"
                />
                {m.art}
              </svg>
              <span className="mt-1 block text-center font-mono text-[11px] text-muted transition-colors group-hover:text-foreground">
                {m.name} <span className="opacity-70">{m.role}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
