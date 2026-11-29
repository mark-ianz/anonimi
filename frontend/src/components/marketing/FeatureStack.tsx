"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface StackFeature {
  id: string;
  name: string;
  title: string;
  line: string;
  /** "ink" = the dark page surface, "light" = paper, "accent" = ultramarine. */
  tone: "ink" | "light" | "accent";
  visual: React.ReactNode;
}

/**
 * Full-height cards that pin and pile up as you scroll. Each card that gets covered
 * shrinks and dims slightly, so the stack reads as depth rather than a list.
 */
export default function FeatureStack({ features }: { features: StackFeature[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const shade = card.querySelector<HTMLElement>("[data-shade]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=96", scrub: true },
        });
        tl.to(card, { scale: 0.93, ease: "none" }, 0);
        if (shade) tl.to(shade, { opacity: 0.55, ease: "none" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {features.map((f, i) => (
        <section
          key={f.id}
          id={f.id}
          aria-labelledby={`${f.id}-title`}
          className="sticky flex min-h-[calc(100svh-6rem)] items-start pb-6"
          style={{ top: `calc(5.5rem + ${i * 0.75}rem)` }}
        >
          <div
            data-card
            className={cn(
              "relative grid w-full origin-top overflow-hidden rounded-[2rem] border lg:min-h-[calc(100svh-9rem)] lg:grid-cols-2",
              f.tone === "light" && "light border-transparent bg-background text-foreground",
              f.tone === "ink" && "border-border bg-card",
              f.tone === "accent" && "border-transparent bg-primary text-primary-foreground",
            )}
          >
            <div className="flex flex-col gap-8 p-7 sm:p-10 lg:p-14">
              <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-[0.08em] opacity-70">
                <span>{f.name}</span>
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}
                </span>
              </div>
              <h2
                id={`${f.id}-title`}
                className="max-w-[10ch] text-[clamp(2.75rem,6.5vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
              >
                {f.title}
              </h2>
              <p className="max-w-sm text-lg leading-snug opacity-75">{f.line}</p>
            </div>
            <div
              className={cn(
                "flex min-h-80 items-center justify-center overflow-hidden p-6 sm:p-10",
                f.tone === "accent" ? "dark bg-background/0" : "bg-muted/60",
              )}
            >
              {/* Capped at 80% so the 1.25× scale tops out at exactly the panel width; full-width visuals never clip. */}
              <div className="w-full max-w-[80%] origin-center sm:scale-110 lg:scale-125 [&>*]:mx-auto">{f.visual}</div>
            </div>
            <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </div>
        </section>
      ))}
    </div>
  );
}
