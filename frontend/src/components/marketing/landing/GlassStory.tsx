"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Glass, { type GlassDrive } from "@/components/marketing/Glass";
import { Container, titleLg } from "@/components/marketing/primitives";
import type { Person } from "@/lib/marketing/glass";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** What a typical messenger knows before you've said a word. */
const asked = ["Alex Rivera", "+1 415 555 0132", "alex.rivera@gmail.com", "San Francisco", "312 contacts"];

const alex: Person[] = [{ x: 0.7, y: 0.42, size: 0.1, skin: "#e7b48c", hair: "#7a3b1d", top: "#e2492f", cut: "short", pace: 1 }];

/** The page stands still while a pane of glass slides over everything that says who you are. */
export default function GlassStory() {
  const root = useRef<HTMLElement>(null);
  const drive = useRef<GlassDrive>({ walk: 0 });

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(drive.current, { walk: 0.7 });
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.3, invalidateOnRefresh: true } })
          .fromTo("[data-pane]", { xPercent: 104 }, { xPercent: 0, duration: 1.5 }, 0)
          .fromTo("[data-behind]", { x: 0 }, { x: 34, duration: 1.5, stagger: 0.03 }, 0)
          .to("[data-before]", { autoAlpha: 0, y: -44, duration: 0.3 }, 1.15)
          .fromTo("[data-after]", { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.4)
          .to(drive.current, { walk: 0, duration: 0.9 }, 0.9)
          .fromTo("[data-id]", { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.35 }, 1.65)
          // Then the details fall away too, and only the person and the ID are left.
          .to("[data-behind]", { x: () => window.innerWidth, duration: 0.9, stagger: 0.07 }, 2)
          .to(drive.current, { walk: -0.2, duration: 1 }, 2)
          .to({}, { duration: 0.15 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="What we don’t ask for" className="relative motion-safe:h-[360vh]">
      <div data-stage className="top-0 grid min-h-svh grid-rows-[auto_1fr] items-center overflow-hidden motion-safe:sticky motion-safe:h-svh lg:grid-cols-[1fr_1.25fr] lg:grid-rows-1">
        <Container className="grid pt-24 lg:mx-0 lg:max-w-none lg:py-20 lg:pl-[max(3rem,calc(50vw-42rem))] lg:pr-6">
          <h2 data-before className={cn(titleLg, "max-w-[12ch] motion-safe:col-start-1 motion-safe:row-start-1")}>
            Other apps start with who you are.
          </h2>
          <p data-after className={cn(titleLg, "max-w-[12ch] motion-safe:invisible motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:mt-6")}>
            We start with a random ID.
          </p>
        </Container>
        <div className="relative flex h-full min-h-[24rem] items-center">
          <ul className="space-y-3 pl-5 sm:pl-10 lg:space-y-5 lg:pl-16">
            {asked.map((a) => (
              <li key={a}>
                <span data-behind className="inline-block whitespace-nowrap font-pub text-[clamp(1.6rem,3.5vw,3.25rem)] font-semibold leading-tight tracking-[-0.03em]">
                  {a}
                </span>
              </li>
            ))}
          </ul>
          <div data-pane className="absolute inset-0 lg:inset-y-0 lg:right-0">
            <Glass people={alex} drive={drive} rib={30} className="size-full" />
          </div>
          <p data-id className="absolute bottom-10 left-5 w-fit rounded-full bg-pub-ink px-6 py-3 font-mono text-xl text-white motion-safe:invisible sm:left-10 lg:bottom-16 lg:left-16 lg:px-8 lg:py-4 lg:text-3xl">
            aid_a8F3kP29
          </p>
        </div>
      </div>
    </section>
  );
}
