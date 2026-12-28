"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Glass, { type GlassDrive } from "@/components/marketing/Glass";
import { crowd } from "@/lib/marketing/people";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** People crossing behind a long pane, one step per bit of scroll. */
export default function PassersBy({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const drive = useRef<GlassDrive>({ walk: 0.7 });
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(drive.current, { walk: 0.12 }, { walk: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "max", scrub: 0.5 } });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className={className}>
      <Glass people={crowd} drive={drive} rib={30} className="size-full" />
    </div>
  );
}
