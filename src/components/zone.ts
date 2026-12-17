/**
 * Page "zones". A section marked data-zone="about" | "net" | "world" owns the
 * fixed background canvas of that name while it crosses the middle of the
 * screen. Outside every zone (hero, projects) no zone canvas runs.
 */
export function watchZone(cb: (zone: string) => void): () => void {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-zone]"));
  const live = new Set<HTMLElement>();
  const report = () => {
    const first = els.find((e) => live.has(e));
    cb(first?.dataset.zone ?? "");
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) live.add(e.target as HTMLElement);
        else live.delete(e.target as HTMLElement);
      }
      report();
    },
    { rootMargin: "-35% 0px -35% 0px" },
  );
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}
