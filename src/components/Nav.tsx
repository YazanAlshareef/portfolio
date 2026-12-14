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
  const last = useRef(0);
  const focused = useRef(false);

  useEffect(() => {
    last.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last.current;
      if (Math.abs(delta) < 6) return;
      setHidden(delta > 0 && y > 120 && !focused.current);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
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
        <a href="#top" className="font-semibold tracking-tight" aria-label={`${name}, back to top`}>
          {name.split(" ")[0].toLowerCase()}
          <span className="font-serif text-lg italic">.</span>
        </a>
        <ul className="flex items-center gap-5 sm:gap-8">
          {items.map((n) => (
            <li key={n.href} className="hidden sm:block">
              <a href={n.href} className="draw">
                {n.label}
              </a>
            </li>
          ))}
          <li className="font-mono text-xs opacity-80">
            ADL <Clock />
          </li>
        </ul>
      </nav>
    </header>
  );
}
