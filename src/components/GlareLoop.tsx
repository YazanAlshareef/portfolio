"use client";

import { useSyncExternalStore } from "react";

/**
 * BlindSpot in one loop. A car drives round the track, the low sun sits dead
 * ahead on the top straight, and the driver is blinded just before the corner
 * where another car is waiting. Then it resets and runs again. Static frame
 * under reduced motion.
 */
const TRACK =
  "M 200 250 H 90 A 65 65 0 0 1 90 120 H 330 A 65 65 0 0 1 330 250 Z";
// The car stops at 64% of the lap, on the top straight just before the right-hand bend.
const STOP = 0.64;

export default function GlareLoop() {
  const still = useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );

  const dur = "7s";
  const loop = { dur, repeatCount: "indefinite" as const };

  return (
    <figure className="max-w-sm">
      <svg
        viewBox="0 0 440 300"
        role="img"
        aria-label="A car loops round a track. The low sun ahead blinds the driver and it crashes into a waiting car, then the loop restarts."
        className="w-full"
      >
        <defs>
          <radialGradient id="sunGlow">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset="0.35" stopColor="#f3b45a" stopOpacity="0.9" />
            <stop offset="1" stopColor="#f3b45a" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* track */}
        <path
          d={TRACK}
          fill="none"
          stroke="#2a2824"
          strokeWidth="34"
          strokeLinejoin="round"
        />
        <path
          d={TRACK}
          fill="none"
          stroke="#efe9df"
          strokeOpacity=".35"
          strokeWidth="2"
          strokeDasharray="10 12"
        />

        {/* sun, low on the horizon at the end of the top straight */}
        <circle cx="402" cy="112" r="46" fill="url(#sunGlow)">
          {!still && (
            <animate
              attributeName="r"
              values="40;50;40"
              dur="3s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <circle cx="402" cy="112" r="14" fill="#fff3c4" />
        {/* glare beam along the top straight */}
        <polygon points="388,112 300,106 300,136" fill="#f3b45a" opacity="0">
          {!still && (
            <animate
              attributeName="opacity"
              values="0;0;0.35;0.35;0;0"
              keyTimes="0;0.5;0.62;0.78;0.82;1"
              {...loop}
            />
          )}
        </polygon>

        {/* waiting car at the bend */}
        <g transform="translate(346 122)">
          <Car color="#7ee0c0" />
        </g>

        {/* driving car */}
        <g>
          <Car color="#ff6a3d" />
          {!still && (
            <animateMotion
              {...loop}
              path={TRACK}
              rotate="auto"
              keyPoints={`0;${STOP};${STOP}`}
              keyTimes="0;0.75;1"
              calcMode="linear"
            />
          )}
          {still && (
            <animateMotion
              dur="1s"
              path={TRACK}
              rotate="auto"
              keyPoints="0.55;0.55"
              keyTimes="0;1"
              calcMode="linear"
              fill="freeze"
            />
          )}
        </g>

        {/* crash burst */}
        <g transform="translate(334 120)" opacity="0">
          {!still && (
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.74;0.76;0.88;0.95;1"
              {...loop}
            />
          )}
          <g>
            {!still && (
              <animateTransform
                attributeName="transform"
                type="scale"
                values="0.3;0.3;1.4;1.8;1.8"
                keyTimes="0;0.74;0.78;0.9;1"
                {...loop}
              />
            )}
            <path
              d="M0 -26 L7 -8 L26 -12 L12 2 L24 20 L5 12 L-2 28 L-9 10 L-26 14 L-14 -2 L-24 -18 L-6 -10Z"
              fill="#f3b45a"
              stroke="#ff6a3d"
              strokeWidth="2"
            />
          </g>
        </g>
      </svg>
      <figcaption className="mt-1 font-mono text-[11px] text-muted">
        Low sun ahead, driver blinded, crash. Then the loop restarts.
      </figcaption>
    </figure>
  );
}

function Car({ color }: { color: string }) {
  return (
    <g>
      <rect x="-15" y="-8" width="30" height="16" rx="5" fill={color} />
      <rect
        x="-3"
        y="-6"
        width="10"
        height="12"
        rx="2"
        fill="#0e0d0b"
        opacity=".55"
      />
      <circle cx="-9" cy="-9" r="3" fill="#0e0d0b" />
      <circle cx="9" cy="-9" r="3" fill="#0e0d0b" />
      <circle cx="-9" cy="9" r="3" fill="#0e0d0b" />
      <circle cx="9" cy="9" r="3" fill="#0e0d0b" />
      <circle cx="14" cy="-4" r="1.8" fill="#fff3c4" />
      <circle cx="14" cy="4" r="1.8" fill="#fff3c4" />
    </g>
  );
}
