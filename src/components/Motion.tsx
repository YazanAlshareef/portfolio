"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Page-wide motion. The page is server-rendered and readable without this;
 * everything here is progressive enhancement, keyed off data attributes:
 *
 *  data-reveal        fade up when it scrolls into view (children stagger)
 *  data-words         words brighten one by one as you scroll through
 *  data-parallax="n"  drift n% of its height while in view
 *  data-magnetic      pulls toward the pointer (fine pointers only)
 *  data-count         counts up from 0 to its text value
 *  data-gallery       horizontal slideshow pinned to vertical scroll
 *  data-marquee       speeds up with scroll velocity
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    // Smooth, inertial scroll. Anchor links go through Lenis too.
    const lenis = new Lenis({ anchors: { offset: 0 }, lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const targets = el.dataset.reveal === "children" ? el.children : el;
        gsap.from(targets, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.from(el.querySelectorAll(".w"), {
          opacity: 0.15,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 10;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.textContent);
        if (!Number.isFinite(end)) return;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Horizontal slideshow, pinned. Only on wide screens; on phones the
      // track stays a native swipe carousel with scroll snapping.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const section = document.querySelector<HTMLElement>("[data-gallery]");
        const track = section?.querySelector<HTMLElement>(".gallery-track");
        if (!section || !track) return;
        section.classList.add("is-pinned");
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              section.style.setProperty("--progress", String(self.progress));
              const slides = track.children.length;
              const idx = Math.min(slides, Math.round(self.progress * (slides - 1)) + 1);
              const counter = section.querySelector("[data-counter]");
              if (counter) counter.textContent = String(idx).padStart(2, "0");
            },
          },
        });
        // Each slide's shutter slats close away as the slide arrives.
        track.querySelectorAll<HTMLElement>("[data-slide]").forEach((slide, i) => {
          if (i === 0) return;
          gsap.fromTo(
            slide.querySelectorAll(".slats span"),
            { scaleX: 1 },
            {
              scaleX: 0,
              stagger: 0.06,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: slide,
                containerAnimation: tween,
                start: "left 95%",
                end: "left 50%",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            slide.querySelector("img"),
            { scale: 1.15 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: slide, containerAnimation: tween, start: "left right", end: "left 20%", scrub: true },
            },
          );
        });
        // Prev/next buttons jump the page to the matching scroll position.
        const go = (dir: number) => {
          const st = tween.scrollTrigger;
          if (!st) return;
          const n = track.children.length - 1;
          const cur = Math.round(st.progress * n);
          const target = Math.max(0, Math.min(n, cur + dir));
          lenis.scrollTo(st.start + (st.end - st.start) * (target / n), { duration: 1.1 });
        };
        // The gallery's own buttons send this event while the section is pinned.
        const onGo = (e: Event) => go((e as CustomEvent<number>).detail);
        section.addEventListener("gallery-go", onGo);
        // Tabbing to a link on an off-screen slide scrolls the page to that slide.
        const onFocusIn = (e: FocusEvent) => {
          const st = tween.scrollTrigger;
          const slide = (e.target as HTMLElement).closest("[data-slide]");
          if (!st || !slide) return;
          // The browser may have scrolled the clipped section sideways to reach the link.
          section.scrollLeft = 0;
          track.scrollLeft = 0;
          const n = track.children.length - 1;
          const idx = Array.from(track.children).indexOf(slide);
          if (idx < 0 || n === 0) return;
          lenis.scrollTo(st.start + (st.end - st.start) * (idx / n), { duration: 0.8 });
        };
        section.addEventListener("focusin", onFocusIn);
        return () => {
          section.classList.remove("is-pinned");
          section.removeEventListener("gallery-go", onGo);
          section.removeEventListener("focusin", onFocusIn);
        };
      });
      cleanups.push(() => mm.revert());

      // Marquee runs faster while the page is scrolling.
      const marquees = gsap.utils.toArray<HTMLElement>("[data-marquee]");
      const anims = marquees.flatMap((m) => m.getAnimations({ subtree: true }));
      const onScroll = ({ velocity }: { velocity: number }) => {
        const rate = 1 + Math.min(Math.abs(velocity) / 6, 5);
        anims.forEach((a) => (a.playbackRate = rate));
      };
      lenis.on("scroll", onScroll);
    });

    // Magnetic elements, fine pointers only.
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    // Fonts and images change layout after load: re-measure once.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      cleanups.forEach((c) => c());
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
