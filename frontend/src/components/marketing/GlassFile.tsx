"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronsLeftRight } from "lucide-react";
import { toCiphertext } from "@/lib/marketing/cipher";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** The honest answer to "what do you know about me?". */
const known: { field: string; value: string }[] = [
  { field: "Name", value: "Never asked" },
  { field: "Phone", value: "Only if you add it" },
  { field: "Email", value: "Private, never shown" },
  { field: "Contacts", value: "Never uploaded" },
  { field: "Messages", value: toCiphertext("see you at the entrance") },
];

/** A file behind glass. Slide the pane off, and there is still nothing in it. */
export default function GlassFile() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);

  const { contextSafe } = useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // A small slide on arrival says the pane can move.
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" }, delay: 0.5 })
          .to("[data-pane]", { xPercent: 14, duration: 0.6, ease: "power3.inOut" })
          .to("[data-pane]", { xPercent: 0, duration: 0.6, ease: "power3.inOut" });
      });
    },
    { scope: root },
  );

  const slide = contextSafe((value: number) => {
    setOpen(value);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to("[data-pane]", { xPercent: value, duration: still ? 0 : 0.35, ease: "power3.out", overwrite: true });
  });

  return (
    <div ref={root} className="rounded-3xl bg-pub-mist p-2.5">
      <div className="relative overflow-hidden rounded-2xl bg-white">
        <dl className="px-6 py-3 sm:px-9 sm:py-5">
          {known.map((k) => (
            <div key={k.field} className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-4 py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="text-muted-foreground">{k.field}</dt>
              <dd className="truncate font-pub text-xl font-semibold tracking-[-0.02em] sm:text-3xl">{k.value}</dd>
            </div>
          ))}
        </dl>
        <div data-pane aria-hidden="true" className="fluted absolute inset-0">
          <span className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-pub-ink text-white">
            <ChevronsLeftRight className="size-5" />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={open}
          onChange={(e) => slide(Number(e.target.value))}
          aria-label="Slide the glass off the file"
          className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl ring-inset ring-pub-blue peer-focus-visible:ring-3" />
      </div>
      <p className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-4 px-6 pb-4 pt-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:px-9">
        <span className="text-muted-foreground">You</span>
        <span className="font-mono text-base sm:text-3xl">aid_a8F3kP29</span>
      </p>
    </div>
  );
}
