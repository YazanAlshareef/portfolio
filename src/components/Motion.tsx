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
 *  data-fade          the whole element brightens as it scrolls into view
 *  data-parallax="n"  drift n% of its height while in view
 *  data-magnetic      pulls toward the pointer (fine pointers only)
 *  data-count         counts up from 0 to its text value
 *  data-marquee       speeds up with scroll velocity
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    // Smooth, inertial scroll. Anchor links go through Lenis too.
    const lenis = new Lenis({ anchors: { offset: -96 }, lerp: 0.11 });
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

      // Words brighten one by one as the block scrolls up through the screen.
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.from(el.querySelectorAll(".w"), {
          opacity: 0.15,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "bottom 55%",
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, {
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 60%",
            scrub: true,
          },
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
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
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

      // Marquee runs faster while the page is scrolling.
      const anims = gsap.utils
        .toArray<HTMLElement>("[data-marquee]")
        .flatMap((m) => m.getAnimations({ subtree: true }));
      lenis.on("scroll", ({ velocity }: { velocity: number }) => {
        const rate = 1 + Math.min(Math.abs(velocity) / 6, 5);
        anims.forEach((a) => (a.playbackRate = rate));
      });
    });

    // Magnetic elements, fine pointers only.
    if (window.matchMedia("(pointer: fine)").matches) {
      document
        .querySelectorAll<HTMLElement>("[data-magnetic]")
        .forEach((el) => {
          const xTo = gsap.quickTo(el, "x", {
            duration: 0.5,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: 0.5,
            ease: "power3.out",
          });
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
