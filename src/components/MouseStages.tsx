"use client";

import { useState } from "react";
import Image from "next/image";
import MouseArt, { type Stage } from "@/components/MouseArt";
import { mouseStages } from "@/data/life";

export default function MouseStages() {
  const [i, setI] = useState(0);
  const s = mouseStages[i];
  return (
    <div>
      <div role="tablist" aria-label="Design stages" className="flex flex-wrap gap-2">
        {mouseStages.map((m, k) => (
          <button
            key={m.key}
            role="tab"
            id={`ms-tab-${m.key}`}
            aria-selected={k === i}
            aria-controls="ms-panel"
            onClick={() => setI(k)}
            className={`btn text-sm ${k === i ? "btn-accent" : ""}`}
          >
            {m.title}
          </button>
        ))}
      </div>
      <div
        id="ms-panel"
        role="tabpanel"
        aria-labelledby={`ms-tab-${s.key}`}
        className="mt-6 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
      >
        <figure className="overflow-hidden rounded-2xl border border-line bg-black/20">
          <div className="mx-auto aspect-[400/540] max-h-[34rem] w-full">
            <MouseArt stage={s.key as Stage} />
          </div>
          <figcaption className="border-t border-line px-4 py-2 font-mono text-xs text-muted">
            Digital illustration, redrawn from my sketches and photos. Not a measured design.
          </figcaption>
        </figure>
        <div>
          <p className="max-w-prose text-lg">{s.blurb}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {s.photos.map((p) => (
              <li key={p.src}>
                <figure>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.w}
                    height={p.h}
                    sizes="(min-width:768px) 16vw, 45vw"
                    className="aspect-square w-full rounded-lg object-cover"
                  />
                  <figcaption className="mt-1 text-xs text-muted">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-xs text-muted">Photos are my own university work.</p>
        </div>
      </div>
    </div>
  );
}
