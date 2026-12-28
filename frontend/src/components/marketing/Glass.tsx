"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { createGlass, drawPerson, type Person } from "@/lib/marketing/glass";
import { cn } from "@/lib/utils";

/** Moved from outside, by a scroll timeline for example. Read on every frame. */
export interface GlassDrive {
  walk: number;
}

interface GlassProps {
  people?: Person[];
  drive?: RefObject<GlassDrive>;
  /** Width of one rib in pixels. */
  rib?: number;
  /** People lean towards the pointer. */
  follow?: boolean;
  /** What sits sharp on the front of the glass. */
  children?: ReactNode;
  className?: string;
}

/** How much smaller the scene behind the glass is painted. Nobody can tell through the ribs. */
const SCALE = 0.3;
const NOBODY: Person[] = [];

/**
 * A pane of fluted glass with people behind it. Elements marked `data-behind` inside the nearest
 * `data-stage` are painted behind it too, wherever they are at that moment.
 */
export default function Glass({ people = NOBODY, drive, rib = 26, follow = false, children, className }: GlassProps) {
  const pane = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = pane.current;
    const view = canvas.current;
    const source = document.createElement("canvas");
    const g = source.getContext("2d");
    if (!box || !view || !g) return;
    const glass = createGlass(view);
    if (!glass) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = [...(box.closest("[data-stage]")?.querySelectorAll<HTMLElement>("[data-behind]") ?? [])].map((el) => {
      const css = getComputedStyle(el);
      return { el, font: `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`, color: css.color, height: el.offsetHeight };
    });

    let width = 0;
    let height = 0;
    let look = 0;
    let looking = 0;
    let running = false;

    const paint = () => {
      if (!width || !height) return;
      const now = still ? 0 : performance.now() / 1000;
      const walk = drive?.current.walk ?? 0;
      g.setTransform(source.width / width, 0, 0, source.height / height, 0, 0);
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, width, height);
      people.forEach((p, i) => {
        const step = walk * (p.pace ?? 0);
        const unit = p.size * height;
        const breath = Math.sin(now * 1.1 + i * 2.1) * unit * 0.045;
        const bounce = Math.abs(Math.sin(step * 16)) * unit * 0.14;
        drawPerson(g, p, p.x * width + step * width + look * unit * 0.5, p.y * height + breath - bounce, unit, Math.sin(now * 0.7 + i * 1.7) * 0.035 + look * 0.16);
      });
      if (words.length) {
        const own = box.getBoundingClientRect();
        g.textBaseline = "middle";
        for (const w of words) {
          const r = w.el.getBoundingClientRect();
          if (r.right < own.left || r.left > own.right) continue;
          g.save();
          g.translate(r.left - own.left, r.top - own.top + r.height / 2);
          g.scale(r.height / w.height, r.height / w.height);
          g.font = w.font;
          g.fillStyle = w.color;
          g.fillText(w.el.innerText, 0, 0);
          g.restore();
        }
      }
      glass.paint(source, width, height, rib);
    };

    const tick = () => {
      look += (looking - look) * 0.05;
      paint();
    };

    const measure = new ResizeObserver(() => {
      width = box.offsetWidth;
      height = box.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      view.width = Math.round(width * dpr);
      view.height = Math.round(height * dpr);
      source.width = Math.max(2, Math.round(width * SCALE));
      source.height = Math.max(2, Math.round(height * SCALE));
      for (const w of words) {
        w.height = w.el.offsetHeight;
        w.font = `${getComputedStyle(w.el).fontWeight} ${getComputedStyle(w.el).fontSize} ${getComputedStyle(w.el).fontFamily}`;
      }
      paint();
      view.dataset.ready = "";
    });
    measure.observe(box);

    // Nothing is painted while the pane is off screen.
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === running || still) return;
      running = entry.isIntersecting;
      if (running) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    });
    seen.observe(box);

    const onPoint = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      looking = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 1.4));
    };
    const watching = follow && !still && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (watching) window.addEventListener("pointermove", onPoint, { passive: true });

    return () => {
      measure.disconnect();
      seen.disconnect();
      gsap.ticker.remove(tick);
      if (watching) window.removeEventListener("pointermove", onPoint);
      glass.dispose();
    };
  }, [people, drive, rib, follow]);

  return (
    <div ref={pane} className={cn("fluted relative overflow-hidden", className)}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0 transition-opacity duration-300 data-ready:opacity-100" />
      {children}
    </div>
  );
}
