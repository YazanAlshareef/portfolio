"use client";

import { useState, type ReactNode } from "react";

/**
 * Three original, silly "how people imagine Australia" scenes drawn for this
 * site: a kangaroo in a hat, a spider riding a shark, and an eagle on a camel.
 * They are not based on any existing character. Click a scene to hear it.
 */

const INK = "#0e0d0b";

const scenes: { name: string; line: string; art: ReactNode; motion: string }[] =
  [
    {
      name: "Kangaroo in a hat",
      line: "G'day. I hop to conclusions, but only after the tests pass.",
      motion: "outback-hop",
      art: (
        <>
          <ellipse cx="120" cy="168" rx="58" ry="6" fill={INK} opacity=".35" />
          <path
            className="outback-tail"
            d="M70 130c-30 6-44 26-46 36 22-4 44-10 62-22z"
            fill="#c9773f"
          />
          <path d="M92 150l-14 18h34l6-20z" fill="#b8652f" />
          <path d="M120 150l10 18h30l-8-22z" fill="#b8652f" />
          <ellipse cx="116" cy="112" rx="40" ry="46" fill="#d98a4e" />
          <ellipse cx="124" cy="124" rx="22" ry="22" fill="#efc7a0" />
          <path d="M118 120h22l-4 12h-14z" fill="#b8652f" opacity=".5" />
          <path d="M142 96l24 10-6 12-26-6z" fill="#c9773f" />
          <path d="M150 112l14 20-10 4-12-16z" fill="#c9773f" />
          <circle cx="130" cy="66" r="24" fill="#d98a4e" />
          <path d="M120 50l-8-34 14 6 6 28z" fill="#c9773f" />
          <path d="M134 48l8-34 10 8-2 30z" fill="#c9773f" />
          <ellipse cx="146" cy="72" rx="12" ry="10" fill="#efc7a0" />
          <circle cx="150" cy="68" r="3" fill={INK} />
          <circle cx="130" cy="62" r="4" fill={INK} />
          <circle cx="131" cy="61" r="1.3" fill="#fff" />
          {/* hat: wide brim, band, one cork */}
          <ellipse cx="130" cy="46" rx="42" ry="9" fill="#7a5230" />
          <path d="M106 46c0-24 48-24 48 0z" fill="#94653a" />
          <rect x="106" y="38" width="48" height="6" fill="#ff6a3d" />
          <circle cx="86" cy="52" r="2.4" fill="#7a5230" />
          <circle cx="82" cy="58" r="2.4" fill="#7a5230" />
          <circle cx="90" cy="60" r="2.4" fill="#7a5230" />
        </>
      ),
    },
    {
      name: "Spider riding a shark",
      line: "Eight legs, one shark, zero fear of production.",
      motion: "outback-swim",
      art: (
        <>
          <path
            d="M10 150q20-10 40 0t40 0 40 0 40 0 40 0 20-6v30H10z"
            fill="#7ee0c0"
            opacity=".25"
          />
          <path
            d="M24 118c34-30 120-34 170 4l24-20-6 38 8 22-30-12c-52 16-120 10-166-14z"
            fill="#6f8aa3"
          />
          <path
            d="M60 130c40 20 100 22 132 2l-4-8c-40 18-90 14-128 0z"
            fill="#dfe8ef"
          />
          <path d="M108 92l20-34 14 40z" fill="#5a7690" />
          <circle cx="52" cy="116" r="4" fill={INK} />
          <path d="M30 130l30 6-8 8-14-4zM62 136l10 2-4 6z" fill="#fff" />
          {/* spider */}
          <g className="outback-legs">
            {[-1, 1].flatMap((side) =>
              [0, 1, 2, 3].map((i) => (
                <path
                  key={`${side}${i}`}
                  d={`M${124 + side * 8} ${74 + i * 3}q${side * (20 + i * 4)} ${-14 + i * 6} ${side * (28 + i * 2)} ${6 + i * 8}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )),
            )}
          </g>
          <ellipse cx="124" cy="82" rx="14" ry="16" fill="#3a2a4a" />
          <circle cx="124" cy="62" r="11" fill="#3a2a4a" />
          <rect x="112" y="58" width="24" height="7" rx="3" fill={INK} />
          <path d="M112 58h24" stroke="#ff6a3d" strokeWidth="1.5" />
        </>
      ),
    },
    {
      name: "Eagle on a camel",
      line: "Wedge-tailed view from up here: the demo link works.",
      motion: "outback-walk",
      art: (
        <>
          <ellipse cx="120" cy="170" rx="70" ry="6" fill={INK} opacity=".35" />
          <path
            d="M60 130h120v10h-6l-4 30h-12l-4-28h-60l-4 28H74l-4-30h-10z"
            fill="#c8a06a"
          />
          <path
            className="outback-hump"
            d="M72 130c0-30 20-40 34-24 14-18 38-4 38 24z"
            fill="#d6b07a"
          />
          <path
            d="M164 126c12-4 18-20 20-46l14 2c0 34-8 56-34 64z"
            fill="#d6b07a"
          />
          <ellipse cx="204" cy="78" rx="16" ry="11" fill="#d6b07a" />
          <circle cx="206" cy="74" r="2.6" fill={INK} />
          <path d="M196 86q8 4 16 0" stroke={INK} strokeWidth="2" fill="none" />
          <path d="M60 134l-12 20 6 2 14-18z" fill="#c8a06a" />
          {/* eagle */}
          <g className="outback-flap" style={{ transformOrigin: "118px 78px" }}>
            <path
              d="M118 80C96 64 70 66 52 84c22-2 40 2 66 8z"
              fill="#5a3b24"
            />
            <path d="M118 80c22-16 48-14 66 4-22-2-40 2-66 8z" fill="#5a3b24" />
          </g>
          <ellipse cx="118" cy="92" rx="14" ry="20" fill="#6b4630" />
          <circle cx="118" cy="66" r="10" fill="#f3efe6" />
          <path d="M124 66l12 5-12 3z" fill="#f3b45a" />
          <circle cx="120" cy="64" r="2" fill={INK} />
          <path
            d="M110 108l-4 10M126 108l4 10"
            stroke="#f3b45a"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      ),
    },
  ];

export default function Outback() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      <ul className="grid gap-6 sm:grid-cols-3">
        {scenes.map((s, i) => (
          <li key={s.name}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              aria-pressed={open === i}
              className="group block w-full rounded-2xl border border-line bg-surface/60 p-3 text-left transition-colors hover:border-accent focus-visible:border-accent"
            >
              <svg
                viewBox="0 0 240 180"
                role="img"
                aria-label={s.name}
                className={`w-full ${s.motion}`}
              >
                {s.art}
              </svg>
              <span className="mt-2 block font-mono text-xs text-muted">
                {s.name}
              </span>
              <span className="mt-1 block min-h-10 text-sm" aria-live="polite">
                {open === i ? s.line : "Click me"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
