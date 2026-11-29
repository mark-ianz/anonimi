"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const LETTERS = "anonimi".split("");

/**
 * The oversized footer wordmark. Letters lean away from the cursor and spring back when it
 * leaves: decorative, so it only runs on devices with a real pointer and without reduced motion.
 */
export default function KineticWordmark() {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", el);
      const movers = letters.map((l) => ({
        x: gsap.quickTo(l, "x", { duration: 0.7, ease: "power3" }),
        y: gsap.quickTo(l, "y", { duration: 0.7, ease: "power3" }),
        r: gsap.quickTo(l, "rotation", { duration: 0.9, ease: "power3" }),
      }));

      // Rest positions in page coordinates, measured while letters are untransformed.
      let centers: { x: number; y: number; size: number }[] = [];
      const measure = () => {
        centers = letters.map((l) => {
          const b = l.getBoundingClientRect();
          return { x: b.left + b.width / 2 + window.scrollX, y: b.top + b.height / 2 + window.scrollY, size: b.height };
        });
      };
      measure();

      const onMove = (e: PointerEvent) => {
        letters.forEach((_, i) => {
          const c = centers[i];
          const dx = c.x - e.pageX;
          const dy = c.y - e.pageY;
          const dist = Math.hypot(dx, dy) || 1;
          const reach = c.size * 0.9;
          const force = Math.max(0, 1 - dist / reach); // 1 at the cursor, 0 beyond reach
          const push = force * c.size * 0.22;
          movers[i].x((dx / dist) * push);
          movers[i].y((dy / dist) * push);
          movers[i].r((dx / dist) * force * 14);
        });
      };
      const onLeave = () => movers.forEach((m) => (m.x(0), m.y(0), m.r(0)));
      const onResize = () => {
        gsap.set(letters, { x: 0, y: 0, rotation: 0 });
        measure();
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      window.addEventListener("resize", onResize);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("resize", onResize);
      };
    },
    { scope: root },
  );

  return (
    <p
      ref={root}
      aria-hidden="true"
      className="flex select-none justify-center overflow-hidden px-3 text-[23vw] font-semibold leading-[0.74] tracking-[-0.07em] text-foreground"
    >
      {LETTERS.map((l, i) => (
        <span key={i} data-letter className="inline-block will-change-transform">
          {l}
        </span>
      ))}
    </p>
  );
}
