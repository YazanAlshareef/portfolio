/**
 * Digital illustrations of the mouse project, redrawn from my own sketches and
 * photos. They are illustrations, not measured designs. One SVG, four stages.
 */
export type Stage = "sketch" | "drawing" | "mvp" | "final";

const BODY =
  "M200 478 C128 470 92 400 92 318 C92 250 98 196 112 150 C122 118 140 96 160 90 L240 90 C260 96 278 118 288 150 C302 196 308 250 308 318 C308 400 272 470 200 478 Z";
const PADS = [
  { x: 118, y: 74, w: 36, h: 86, r: -8 },
  { x: 160, y: 56, w: 38, h: 96, r: -2 },
  { x: 204, y: 56, w: 38, h: 96, r: 2 },
  { x: 246, y: 74, w: 36, h: 86, r: 8 },
];
const FINGERS = [
  "M118 150 C112 110 112 60 124 22 C132 0 156 4 158 28 C160 70 156 120 154 160 Z",
  "M160 152 C158 100 158 40 170 10 C180 -12 204 -4 202 22 C200 70 198 120 198 160 Z",
  "M202 152 C202 100 202 40 214 6 C224 -14 248 -6 246 20 C244 70 242 120 240 160 Z",
  "M244 160 C244 120 244 80 252 40 C258 14 280 12 282 36 C284 80 280 120 282 160 Z",
];

export default function MouseArt({ stage }: { stage: Stage }) {
  const sketch = stage === "sketch";
  const drawing = stage === "drawing";
  const mvp = stage === "mvp";
  const final = stage === "final";
  return (
    <svg
      viewBox="0 -30 400 540"
      role="img"
      aria-label={
        {
          sketch: "Digital pencil sketch of a mouse with one button for each finger.",
          drawing: "Digital drawing of the mouse in grey with orange finger pads.",
          mvp: "Illustration of the first clay model of the mouse.",
          final: "Illustration of the final mouse with a hand resting on it.",
        }[stage]
      }
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full"
    >
      <defs>
        <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
        <filter id="clay" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="9" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
        <linearGradient id="grey" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9aa0a8" />
          <stop offset="0.6" stopColor="#6b7078" />
          <stop offset="1" stopColor="#3b3f45" />
        </linearGradient>
        <radialGradient id="dome" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#b9bec5" />
          <stop offset="1" stopColor="#5b6068" />
        </radialGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c89473" />
          <stop offset="1" stopColor="#a8714f" />
        </linearGradient>
      </defs>

      <rect x="-400" y="-400" width="1200" height="1300" fill={sketch ? "#f3efe6" : drawing ? "#e8672d" : mvp ? "#d9d4c8" : "#e8672d"} />
      {final && (
        <g opacity="0.35" fill="#2f7a3f">
          <rect x="40" y="40" width="22" height="300" rx="10" />
          <rect x="330" y="120" width="18" height="260" rx="9" />
        </g>
      )}

      {sketch && (
        <g filter="url(#wobble)" fill="none" stroke="#2a2724" strokeLinecap="round">
          <path d="M200 -10 V500 M60 300 H340" stroke="#9c968a" strokeWidth="1" strokeDasharray="5 6" />
          <path d={BODY} strokeWidth="2.2" />
          <path d={BODY} strokeWidth="1" transform="translate(2 -2)" opacity="0.5" />
          {PADS.map((p, i) => (
            <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="14" transform={`rotate(${p.r} ${p.x + p.w / 2} ${p.y + p.h / 2})`} strokeWidth="1.8" />
          ))}
          <ellipse cx="318" cy="238" rx="18" ry="30" transform="rotate(12 318 238)" strokeWidth="1.8" />
          <circle cx="104" cy="214" r="9" strokeWidth="1.6" />
          <path d="M150 300 C170 262 230 262 250 300 C240 400 160 400 150 300Z" strokeWidth="1.2" strokeDasharray="4 5" />
          <path d="M300 46 L286 74 M395 240 L340 238" stroke="#c4552a" strokeWidth="1.4" />
        </g>
      )}
      {sketch && (
        <g fontFamily="monospace" fontSize="11" fill="#c4552a">
          <text x="236" y="38">one button per finger</text>
          <text x="302" y="268">thumb</text>
        </g>
      )}

      {drawing && (
        <g>
          <path d={BODY} fill="#17181a" transform="translate(10 12)" opacity="0.9" />
          <path d={BODY} fill="url(#grey)" stroke="#101113" strokeWidth="5" strokeLinejoin="round" />
          <path d="M140 330 C150 280 250 280 260 330 C262 420 150 430 140 330Z" fill="#fff" opacity="0.12" />
          {PADS.map((p, i) => (
            <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="14" fill="#d9472b" stroke="#101113" strokeWidth="3.5" transform={`rotate(${p.r} ${p.x + p.w / 2} ${p.y + p.h / 2})`} />
          ))}
          <ellipse cx="318" cy="238" rx="18" ry="30" transform="rotate(12 318 238)" fill="#2a4fd6" stroke="#101113" strokeWidth="3.5" />
          <circle cx="104" cy="214" r="9" fill="#f0c53a" stroke="#101113" strokeWidth="3" />
        </g>
      )}

      {mvp && (
        <g filter="url(#clay)">
          <path d={BODY} fill="#e9dcc2" stroke="#b9a98a" strokeWidth="4" strokeLinejoin="round" />
          <path d="M140 330 C150 270 250 270 260 330 C262 420 150 430 140 330Z" fill="#f3e8d1" stroke="#cdbd9d" strokeWidth="3" />
          {PADS.map((p, i) => (
            <rect key={i} x={p.x + 3} y={p.y + 3} width={p.w - 6} height={p.h - 6} rx="14" fill="#d8c8a6" stroke="#b09c78" strokeWidth="3" transform={`rotate(${p.r} ${p.x + p.w / 2} ${p.y + p.h / 2})`} />
          ))}
          <ellipse cx="318" cy="238" rx="17" ry="28" transform="rotate(12 318 238)" fill="#e0d2b2" stroke="#b09c78" strokeWidth="3" />
        </g>
      )}

      {final && (
        <g>
          <path d={BODY} fill="#0e0f10" transform="translate(10 12)" opacity="0.8" />
          <path d={BODY} fill="url(#grey)" stroke="#101113" strokeWidth="5" strokeLinejoin="round" />
          <path d="M140 340 C150 280 250 280 260 340 C262 430 150 440 140 340Z" fill="url(#dome)" stroke="#2c2f34" strokeWidth="2" />
          {PADS.map((p, i) => (
            <rect key={i} className="mouse-pad" style={{ animationDelay: `${i * 0.35}s` }} x={p.x} y={p.y} width={p.w} height={p.h} rx="14" fill="#e0452a" stroke="#101113" strokeWidth="3.5" transform={`rotate(${p.r} ${p.x + p.w / 2} ${p.y + p.h / 2})`} />
          ))}
          <ellipse cx="318" cy="238" rx="18" ry="30" transform="rotate(12 318 238)" fill="#2a4fd6" stroke="#101113" strokeWidth="3.5" />
          <circle cx="104" cy="214" r="9" fill="#f0c53a" stroke="#101113" strokeWidth="3" />
          {/* hand */}
          <g opacity="0.5">
            {FINGERS.map((d, i) => (
              <path key={i} d={d} fill="url(#skin)" stroke="#6b4129" strokeWidth="3" strokeLinejoin="round" transform={`translate(0 ${i === 1 || i === 2 ? 42 : 52})`} />
            ))}
            <path d="M112 160 C98 190 94 260 110 330 C130 400 180 430 210 420 C260 410 300 380 306 310 C308 260 300 200 284 160 Z" fill="url(#skin)" stroke="#6b4129" strokeWidth="3" strokeLinejoin="round" />
            <path d="M296 262 C322 252 340 270 334 296 C328 316 304 322 296 312 Z" fill="url(#skin)" stroke="#6b4129" strokeWidth="3" strokeLinejoin="round" />
            <path d="M140 200 C170 215 230 215 262 200" fill="none" stroke="#6b4129" strokeWidth="2" opacity="0.5" />
          </g>
        </g>
      )}
    </svg>
  );
}
