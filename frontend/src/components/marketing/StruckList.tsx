"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { titleLg } from "@/components/marketing/primitives";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Each line is struck out as it passes the middle of the screen. */
export default function StruckList({ items }: { items: string[] }) {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-strike]").forEach((line) => {
          gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 78%", end: "top 52%", scrub: 0.3 } });
        });
      });
    },
    { scope: root },
  );
  return (
    <ul ref={root} className="space-y-3 sm:space-y-5">
      {items.map((item) => (
        <li key={item}>
          <s className={cn(titleLg, "relative inline-block no-underline")}>
            {item}
            <span data-strike aria-hidden="true" className="absolute inset-x-[-0.1em] top-[54%] h-[0.09em] origin-left rounded-full bg-pub-blue" />
          </s>
        </li>
      ))}
    </ul>
  );
}
