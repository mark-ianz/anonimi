"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Gone, Grouped, Invited, Reported, Sealed, Temporary } from "@/components/marketing/landing/MorphStage";
import { Container, titleLg } from "@/components/marketing/primitives";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Exchange {
  q: string;
  a: ReactNode;
  /** The real screen that proves it, and the room it needs. */
  frame: string;
  ui: ReactNode;
}

const talk: Exchange[] = [
  { q: "so who can read this?", a: "You two. The text is scrambled before it reaches us.", frame: "h-[290px] w-[440px] rounded-3xl", ui: <Sealed xray /> },
  { q: "what if i say something dumb", a: "Put a timer on it, 1 minute to 24 hours. Then it’s gone for both of you.", frame: "h-[136px] w-[380px] rounded-full", ui: <Gone active /> },
  { q: "do randoms get in?", a: "They wait in Message Requests until you say yes.", frame: "h-[196px] w-[470px] rounded-3xl", ui: <Invited /> },
  { q: "and group chats?", a: "Groups have a door. You approve everyone who comes in.", frame: "h-[300px] w-[420px] rounded-3xl", ui: <Grouped /> },
  {
    q: "i just need it for tonight",
    a: (
      <>
        Take 24 hours. No email, no password.{" "}
        <Link href="/temporary" className="underline decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-white">
          Start now
        </Link>
      </>
    ),
    frame: "size-[330px] rounded-full",
    ui: <Temporary active />,
  },
  { q: "what about creeps", a: "Report them. A moderator reads your report, and the encrypted text stays blank.", frame: "h-[360px] w-[410px] rounded-3xl", ui: <Reported /> },
];

/** The features, asked for the way people ask. One long chat you read by scrolling. */
export default function HardQuestions() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-exchange]").forEach((row) => {
          const [q, a, ui] = ["[data-q]", "[data-a]", "[data-ui]"].map((s) => row.querySelector(s));
          // The question comes first, the answer a beat later, each growing from its own tail.
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 78%", toggleActions: "play none none none" } })
            .fromTo(q, { autoAlpha: 0, scale: 0.92, y: 18 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.4, ease: "power4.out" })
            .fromTo(a, { autoAlpha: 0, scale: 0.92, y: 18 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.45, ease: "power4.out" }, 0.4);
          gsap.fromTo(ui, { y: 70 }, { y: -30, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  const bubble = "w-fit rounded-[1.75rem] px-6 py-4 text-xl leading-snug sm:px-8 sm:py-5 sm:text-[1.75rem]";

  return (
    <section ref={root} aria-labelledby="questions-heading" className="overflow-x-clip bg-pub-mist py-24 sm:py-36">
      <Container className="max-w-[76rem]">
        <h2 id="questions-heading" className={cn(titleLg, "text-center")}>
          Go ahead, ask.
        </h2>
        <ol className="mt-16 space-y-16 sm:mt-24 sm:space-y-24">
          {talk.map((t) => (
            <li key={t.q} data-exchange className="flex flex-col gap-5">
              <p data-q className={cn(bubble, "origin-bottom-left self-start rounded-bl-lg bg-white text-pub-ink")}>
                {t.q}
              </p>
              <div className="flex flex-col items-end gap-6">
                <p data-a className={cn(bubble, "max-w-[26ch] origin-bottom-right rounded-br-lg bg-pub-blue text-white")}>
                  {t.a}
                </p>
                <div data-ui className="max-sm:[zoom:0.74] lg:[zoom:1.2] max-[359px]:[zoom:0.6]">
                  <div className={cn("dark overflow-hidden bg-card text-foreground", t.frame)}>{t.ui}</div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
