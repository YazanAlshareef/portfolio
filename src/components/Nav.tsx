"use client";

import { useEffect, useRef, useState } from "react";
import Clock from "@/components/Clock";

type Item = { label: string; href: string };

/**
 * Fixed top bar. It slides away while you scroll down and comes back as soon
 * as you scroll up, or when a link inside it has keyboard focus.
 */
export default function Nav({ name, items }: { name: string; items: Item[] }) {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const last = useRef(0);
  const focused = useRef(false);

  useEffect(() => {
    last.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Scroll progress bar and the current section, both cheap reads.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current)
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      let current = "";
      for (const n of items) {
        const el = document.querySelector(n.href);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4)
          current = n.href;
      }
      setActive(current);
      const delta = y - last.current;
      if (Math.abs(delta) < 6) return;
      setHidden(delta > 0 && y > 120 && !focused.current);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className="site-nav fixed inset-x-0 top-0 z-50 mix-blend-difference"
        data-hidden={hidden}
        onFocus={() => {
          focused.current = true;
          setHidden(false);
        }}
        onBlur={() => {
          focused.current = false;
        }}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 text-sm text-white sm:px-6"
        >
          <a
            href="#top"
            className="font-semibold tracking-tight"
            aria-label={`${name}, back to top`}
          >
            {name.split(" ")[0].toLowerCase()}
            <span className="font-serif text-lg italic">.</span>
          </a>
          <ul className="flex items-center gap-5 sm:gap-8">
            {items.map((n) => (
              <li key={n.href} className="hidden sm:block">
                <a
                  href={n.href}
                  className="draw"
                  aria-current={active === n.href ? "true" : undefined}
                  data-active={active === n.href}
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="font-mono text-xs opacity-80">
              ADL <Clock />
            </li>
            <li className="sm:hidden">
              <button
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
                className="font-mono text-xs uppercase"
              >
                {open ? "Close" : "Menu"}
              </button>
            </li>
          </ul>
        </nav>
        <div className="h-0.5 w-full bg-transparent" aria-hidden="true">
          <div ref={bar} className="h-0.5 origin-left scale-x-0 bg-white" />
        </div>
      </header>
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-0 z-40 bg-background px-4 pt-20 pb-8 sm:hidden"
        >
          <ul className="space-y-4 text-3xl font-semibold tracking-tight">
            {items.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
