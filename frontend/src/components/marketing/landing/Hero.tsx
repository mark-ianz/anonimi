"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Glass, { type GlassDrive } from "@/components/marketing/Glass";
import { CtaLink, lead, titleXl } from "@/components/marketing/primitives";
import { visitor } from "@/lib/marketing/people";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const said = [
  { text: "i’m outside the café", side: "self-start rounded-bl-md origin-bottom-left lg:-ml-24" },
  { text: "blue sweater, can’t miss me", side: "self-start rounded-bl-md origin-bottom-left lg:-ml-24" },
];

/** Someone walks up behind the glass. What they say is sharp; who they are is not. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const drive = useRef<GlassDrive>({ walk: 0 });

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline()
          .fromTo(drive.current, { walk: 0.95 }, { walk: 0, duration: 2, ease: "power2.out" })
          .fromTo("[data-said]", { autoAlpha: 0, scale: 0.92, y: 14 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.4, ease: "power4.out", stagger: 0.75 }, 1.25)
          .fromTo("[data-aid]", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power4.out" }, 2.4);
        // Leaving the page sends them on their way.
        gsap.fromTo("[data-front]", { y: 0 }, { y: -90, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          onUpdate: (s) => {
            if (s.progress > 0.02) gsap.to(drive.current, { walk: -s.progress * 0.62, duration: 0.5, ease: "power2.out", overwrite: true });
            else gsap.to(drive.current, { walk: 0, duration: 0.6, ease: "power2.out", overwrite: true });
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero className="grid min-h-svh grid-rows-[auto_minmax(23rem,1fr)] pt-16 lg:h-svh lg:max-h-[68rem] lg:min-h-[38rem] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:grid-rows-1">
      <div className="flex flex-col justify-center px-5 pb-10 pt-8 sm:px-8 lg:py-10 lg:pl-[max(3rem,calc(50vw-42rem))] lg:pr-28">
        <h1 className={cn(titleXl, "animate-appear sm:whitespace-nowrap")}>
          Say anything.
          <br />
          Reveal nothing.
        </h1>
        <p className={cn(lead, "mt-5 max-w-[30ch] animate-appear [animation-delay:70ms] sm:mt-6")}>Private messaging with an ID instead of your phone number.</p>
        <div className="mt-7 flex animate-appear flex-wrap gap-2.5 [animation-delay:120ms] sm:mt-9">
          <CtaLink href="/register">Get your AID</CtaLink>
          <CtaLink href="/temporary" variant="outline">
            Try it for 24 hours
          </CtaLink>
        </div>
      </div>
      <div className="relative">
        <Glass people={visitor} drive={drive} follow className="absolute inset-0" />
        <div data-front className="absolute inset-x-5 bottom-6 flex flex-col gap-2 sm:inset-x-8 lg:inset-x-10 lg:bottom-12">
          {said.map((m) => (
            <p key={m.text} data-said className={cn("w-fit rounded-3xl bg-pub-ink px-5 py-3 text-lg text-white motion-safe:invisible lg:px-6 lg:py-4 lg:text-2xl", m.side)}>
              {m.text}
            </p>
          ))}
          <p data-aid className="w-fit rounded-full border border-pub-ink/15 bg-white px-4 py-1.5 font-mono text-sm text-pub-ink motion-safe:invisible lg:-ml-24 lg:text-base">
            aid_a8F3kP29
          </p>
        </div>
      </div>
    </section>
  );
}
