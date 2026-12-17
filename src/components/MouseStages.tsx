"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { clayViews, drawingViews, finalStills, modelTop, mouseStages, sketchViews, type Photo } from "@/data/life";

// The 3D library is only fetched when the final stage opens and scrolls into view.
const Viewer = dynamic(() => import("@/components/mouse3d/Viewer"), {
  ssr: false,
  loading: () => <div className="aspect-[16/10] w-full rounded-2xl border border-line bg-black/20" />,
});

function Gallery({ views, label }: { views: Photo[]; label: string }) {
  const [i, setI] = useState(0);
  const v = views[i];
  return (
    <div>
      <figure className="overflow-hidden rounded-2xl border border-line bg-black/20">
        <Image src={v.src} alt={v.alt} width={v.w} height={v.h} sizes="(min-width:768px) 60vw, 95vw" className="mx-auto max-h-[34rem] w-full object-contain" />
      </figure>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={label}>
        {views.map((x, k) => (
          <button key={x.src} onClick={() => setI(k)} aria-pressed={k === i} className={`btn text-sm ${k === i ? "btn-accent" : ""}`}>
            {x.caption}
          </button>
        ))}
      </div>
      <p className="mt-2 font-mono text-xs text-muted">Digital version, redrawn from my sketches and photos.</p>
    </div>
  );
}

function Photos({ photos, title }: { photos: Photo[]; title: string }) {
  return (
    <div className="mt-8">
      <h4 className="font-mono text-xs tracking-widest text-muted uppercase">{title}</h4>
      <ul className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p) => (
          <li key={p.src}>
            <figure>
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width:1024px) 22vw, 45vw" className="aspect-[4/3] w-full rounded-lg object-cover" />
              <figcaption className="mt-1 text-xs text-muted">{p.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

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
      <div id="ms-panel" role="tabpanel" aria-labelledby={`ms-tab-${s.key}`} className="mt-6">
        <h3 className="text-2xl font-semibold tracking-tight">{s.heading}</h3>
        <p className="mt-2 max-w-prose text-muted">{s.blurb}</p>
        <div className="mt-6">
          {s.key === "sketch" && <Gallery views={sketchViews} label="Sketch views" />}
          {s.key === "drawing" && <Gallery views={drawingViews} label="Drawing views" />}
          {s.key === "mvp" && <Gallery views={clayViews} label="Digital clay model views" />}
          {s.key === "final" && (
            <>
              <Viewer />
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <figure>
                  <Image src="/mouse/p17-v2.webp" alt={s.photos[0].alt} width={1200} height={1650} sizes="(min-width:768px) 45vw, 95vw" className="aspect-[4/3] w-full rounded-xl border border-line object-cover object-top" />
                  <figcaption className="mt-1 text-xs text-muted">Photo: my painted model, from above</figcaption>
                </figure>
                <figure>
                  <Image src={modelTop.src} alt={modelTop.alt} width={modelTop.w} height={modelTop.h} sizes="(min-width:768px) 45vw, 95vw" className="aspect-[4/3] w-full rounded-xl border border-line object-cover object-top" />
                  <figcaption className="mt-1 text-xs text-muted">The 3D model, from above</figcaption>
                </figure>
              </div>
              <p className="sr-only">{finalStills.length} still renders are also available when 3D is not supported.</p>
            </>
          )}
        </div>
        <Photos photos={s.photos} title={s.key === "mvp" ? "My photos of the clay model" : "My original work"} />
      </div>
    </div>
  );
}
