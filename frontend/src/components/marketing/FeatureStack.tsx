"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Mail, Phone } from "lucide-react";
import Em from "@/components/brand/Em";
import Redacted from "@/components/marketing/Redacted";
import {
  MockChatHeader,
  MockComposer,
  MockFileAttachment,
  MockMessage,
  MockProfileCard,
  MockReadReceipt,
  MockRequestsBanner,
  MockTempChip,
  TypingIndicator,
  formatStealthRemaining,
} from "@/components/marketing/demo/RealUI";
import { Gone, Grouped, Invited, Reported, Sealed, Temporary } from "@/components/marketing/landing/MorphStage";
import { useWhileActive } from "@/hooks/useWhileActive";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ---------- surfaces: each card gets its own presentation, never just a phone ---------- */

/** A floating piece of app UI: the real component on a lifted card surface. */
function Surface({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[1.75rem] border border-border bg-card text-foreground shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)]", className)}>
      {children}
    </div>
  );
}

/** 01: the same chat twice: what you see in front, what our server stores behind it. */
function VisualEncryption() {
  return (
    <div className="relative h-[420px] w-[560px]">
      <div className="absolute right-3 top-2 rotate-[4deg] opacity-80">
        <p className="mb-2 text-right font-mono text-[11px] uppercase tracking-[0.08em] opacity-70">What our server stores</p>
        <Surface className="h-[290px] w-[420px]">
          <Sealed xray />
        </Surface>
      </div>
      <div className="absolute bottom-2 left-3 -rotate-[3deg]">
        <Surface className="h-[290px] w-[420px]">
          <Sealed xray={false} />
        </Surface>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] opacity-70">What you and noor.k see</p>
      </div>
    </div>
  );
}

/** 02: the details other apps ask for, redacted, then the profile card people actually see. */
function VisualIdentity() {
  return (
    <div className="flex w-[440px] flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2" role="img" aria-label="Phone number and email, redacted">
        <span aria-hidden="true" className="inline-flex h-11 items-center gap-2.5 rounded-full border border-border bg-card px-4 text-foreground">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <Redacted label="hidden">+1 415 555 0132</Redacted>
        </span>
        <span aria-hidden="true" className="inline-flex h-11 items-center gap-2.5 rounded-full border border-border bg-card px-4 text-foreground">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <Redacted label="hidden">alex.r@gmail.com</Redacted>
        </span>
      </div>
      <ArrowDown className="h-5 w-5 opacity-50" aria-hidden="true" />
      <Surface className="w-full p-4">
        <div className="origin-top scale-[1.15] pb-[12%]">
          <MockProfileCard username="alexrivera" aid="aid_a8F3kP29" />
        </div>
      </Surface>
    </div>
  );
}

/** 03: the desktop chat, read receipt and typing included. */
function VisualMessaging() {
  return (
    <Surface className="flex h-[440px] w-[520px] flex-col">
      <MockChatHeader name="jamiechen" status="Online" />
      <div className="flex flex-1 flex-col justify-end py-3">
        <MockMessage showAvatar>running 5 late</MockMessage>
        <MockMessage mine position="first">
          no rush
        </MockMessage>
        <MockMessage mine position="last" footer={<MockReadReceipt at="12:04 PM" />}>
          grabbing a table by the window
        </MockMessage>
        <TypingIndicator users={[{ userId: "jamie", username: "jamiechen" }]} />
      </div>
      <MockComposer readOnly />
    </Surface>
  );
}

/** 04: the requests banner as it appears in your chat list, and the sheet it opens. */
function VisualRequests() {
  return (
    <div className="flex w-[470px] flex-col gap-3">
      <Surface className="-rotate-[2deg]">
        <MockRequestsBanner count={2} />
      </Surface>
      <Surface className="h-[196px] rotate-[1deg]">
        <Invited />
      </Surface>
    </div>
  );
}

function VisualGroups() {
  return (
    <Surface className="h-[300px] w-[420px]">
      <Grouped />
    </Surface>
  );
}

/** 06: attachments, big, as the chat shows them. */
function VisualMedia() {
  return (
    <div className="flex w-[460px] flex-col gap-2 [&_p]:text-base">
      <div className="origin-left scale-[1.25] pb-4">
        <MockMessage showAvatar senderName="maya">
          <MockFileAttachment name="floorplan-v3.pdf" size="2.4 MB" />
          here&apos;s the latest
        </MockMessage>
      </div>
      <div className="origin-right scale-[1.25]">
        <MockMessage mine footer={<MockReadReceipt />}>
          <MockFileAttachment name="lease-draft.zip" size="310 KB" />
          and the lease
        </MockMessage>
      </div>
    </div>
  );
}

/** 07: the stealth bubble, and the composer control that set it. */
function VisualStealth({ active }: { active: boolean }) {
  return (
    <div className="flex w-[420px] flex-col items-center gap-6">
      <div className="h-[136px] w-[380px] overflow-hidden rounded-[68px] border border-border bg-card text-foreground shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)]">
        <Gone active={active} />
      </div>
      <Surface className="w-full">
        <MockComposer readOnly stealth duration="1m" />
      </Surface>
    </div>
  );
}

/** 08: the session clock, and the chip the desktop top bar shows. */
function VisualTemporary({ active }: { active: boolean }) {
  const reduce = usePrefersReducedMotion();
  const [left, setLeft] = useState(24 * 3600 - 2);
  useWhileActive(active && !reduce, 1000, () => setLeft((s) => (s > 0 ? s - 1 : 24 * 3600 - 1)));
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="h-[330px] w-[330px] overflow-hidden rounded-full border border-border bg-card text-foreground shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)]">
        <Temporary active={active} />
      </div>
      {/* The chip as it really appears: on the app's top bar (desktop). */}
      <div className="dark flex items-center gap-3 rounded-2xl border border-border bg-background/95 px-4 py-2.5 text-foreground shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
        <MockTempChip remaining={formatStealthRemaining(left * 1000)} />
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">Desktop top bar</span>
      </div>
    </div>
  );
}

function VisualModeration() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Surface className="h-[360px] w-[410px]">
        <Reported />
      </Surface>
      <p className="font-mono text-[11px] uppercase tracking-[0.06em] opacity-70">Blank snapshot: moderators never get encrypted text</p>
    </div>
  );
}

/* ---------- panels ---------- */

type Tone = "ink" | "light" | "accent";

interface Panel {
  id: string;
  name: string;
  title: React.ReactNode;
  line: string;
  tone: Tone;
  label: string;
}

const PANELS: Panel[] = [
  { id: "encryption", name: "Encryption", tone: "ink", title: <>Sealed <Em>end to end.</Em></>, line: "A key per conversation. Message text is ciphertext everywhere but your devices.", label: "A chat flipping between what you see and the ciphertext our server stores." },
  { id: "identity", name: "Identity", tone: "light", title: <>An ID, <Em>not a number.</Em></>, line: "Sign up with an email nobody sees. People find you by @aid, never your phone.", label: "Your profile card showing a username and @aid, with contacts listed by AID." },
  { id: "messaging", name: "Messaging", tone: "ink", title: <>Down to <Em>the tick.</Em></>, line: "Typing, read receipts and replies in real time, on every device.", label: "A chat with a read receipt and a typing indicator." },
  { id: "requests", name: "Requests", tone: "accent", title: <>Invite <Em>only.</Em></>, line: "Strangers land in Message Requests. You decide who gets in.", label: "The Message Requests screen with two requests." },
  { id: "groups", name: "Groups", tone: "ink", title: <>Groups with <Em>a door.</Em></>, line: "Require join requests and approve every new member yourself.", label: "Group settings with join requests required and two people waiting." },
  { id: "media", name: "Media", tone: "light", title: <>Send the <Em>whole thing.</Em></>, line: "Photos, video and files right in the chat. (Files aren't end-to-end encrypted.)", label: "A chat with a PDF and a ZIP attachment." },
  { id: "stealth", name: "Stealth", tone: "ink", title: <>Here, <Em>then gone.</Em></>, line: "Pick 1 minute to 24 hours. When the timer ends, it's gone for both of you.", label: "A stealth message counting down and then blanked." },
  { id: "temporary", name: "Temporary", tone: "accent", title: <><Em>24 hours,</Em> no sign‑up.</>, line: "No email, no password. Claim the account before it expires to keep it.", label: "The conversation list with a temporary account badge." },
  { id: "moderation", name: "Moderation", tone: "ink", title: <>Safety, <Em>sealed.</Em></>, line: "Moderators work from reports. For encrypted chats the snapshot is blank.", label: "A moderator's report with an empty message snapshot." },
];

const N = PANELS.length;

/**
 * The Features page as a morphing stack: each card pins over the last. As the next one arrives it
 * morphs from a rounded capsule into the full card (scrubbed with scroll), its content rising in once
 * it's open, while the card beneath shrinks and dims. Each card has its own presentation (windows,
 * a profile card, a pill, a circle…), all built from real app UI (RealUI kit).
 */
export default function FeatureStack() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Visuals fit their card (see fit below).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Desktop: fit the pinned card's height. Narrow: fit the card width (widest visual is 560px, plus rotation).
    const fit = () =>
      el.style.setProperty(
        "--visual-zoom",
        String(
          window.innerWidth >= 1024
            ? Math.min(1, Math.max(0.5, (window.innerHeight - 240) / 470))
            : Math.min(1, (el.clientWidth - 56) / 580),
        ),
      );
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      const pinned = window.matchMedia("(min-width: 1024px)").matches;
      const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cards.forEach((card, i) => {
        const section = card.closest("section");
        if (!section) return;
        // Which card is "current": the last one whose top has reached the stack line.
        ScrollTrigger.create({
          trigger: section,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });
        // The morph and the sink only make sense where cards pin over each other (desktop).
        if (!pinned || !motionOk) return;
        if (i > 0) {
          const content = card.querySelectorAll<HTMLElement>("[data-card-content]");
          gsap
            .timeline({ scrollTrigger: { trigger: section, start: "top bottom", end: "top top+=150", scrub: true } })
            .fromTo(
              card,
              { clipPath: "inset(14% 34% 14% 34% round 999px)" },
              { clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "power2.inOut" },
              0,
            )
            .fromTo(content, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, ease: "power2.out", stagger: 0.08 }, 0.45);
        }
        const next = cards[i + 1];
        if (!next) return;
        const shade = card.querySelector<HTMLElement>("[data-shade]");
        const sink = gsap.timeline({
          scrollTrigger: { trigger: next.closest("section"), start: "top bottom", end: "top top+=150", scrub: true },
        });
        sink.to(card, { scale: 0.92, ease: "none" }, 0);
        if (shade) sink.to(shade, { opacity: 0.6, ease: "none" }, 0);
      });
    },
    { scope: root },
  );

  const visuals = [
    <VisualEncryption key="0" />,
    <VisualIdentity key="1" />,
    <VisualMessaging key="2" />,
    <VisualRequests key="3" />,
    <VisualGroups key="4" />,
    <VisualMedia key="5" />,
    <VisualStealth key="6" active={active === 6} />,
    <VisualTemporary key="7" active={active === 7} />,
    <VisualModeration key="8" />,
  ];

  return (
    <div ref={root} className="relative">
      {PANELS.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          aria-labelledby={`${p.id}-title`}
          className="flex items-start pb-4 lg:sticky lg:pb-6"
          style={{ top: `calc(5.5rem + ${Math.min(i, 4) * 0.6}rem)` }}
        >
          <article
            data-card
            // Fill exactly the space below this card's pinned position, so no card runs off-screen.
            style={{ ["--card-h" as string]: `calc(100svh - 5.5rem - ${Math.min(i, 4) * 0.6}rem - 1.5rem)` }}
            className={cn(
              "relative grid w-full origin-top overflow-hidden rounded-[2rem] border will-change-transform lg:h-[var(--card-h)] lg:grid-cols-[1fr_auto]",
              p.tone === "light" && "light border-transparent bg-background text-foreground",
              p.tone === "ink" && "border-border bg-card",
              p.tone === "accent" && "border-transparent bg-primary text-primary-foreground",
            )}
          >
            <div className="relative flex flex-col gap-8 p-7 sm:p-10 lg:p-14">
              <div data-card-content className="flex items-baseline justify-between font-mono text-xs uppercase tracking-[0.08em] opacity-70">
                <span>{p.name}</span>
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[0.18em] left-8 select-none font-mono text-[clamp(8rem,18vw,18rem)] font-medium leading-none tracking-[-0.08em] opacity-[0.07]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* Title block sits in the middle of the card, not pinned to its bottom edge. */}
              <div data-card-content className="relative flex flex-1 flex-col justify-center pb-10">
                <h2 id={`${p.id}-title`} className="max-w-[13ch] text-balance text-[clamp(2.5rem,5.4vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
                  {p.title}
                </h2>
                <p className="mt-6 max-w-sm text-pretty text-lg leading-snug opacity-75">{p.line}</p>
              </div>
            </div>
            <div data-card-content className="flex items-center justify-center p-6 pt-0 lg:pr-14 lg:pt-6">
              {/* Visuals fit the card: zoom shrinks layout too, so nothing overflows on short screens. */}
              <div className={cn("origin-center", p.tone === "accent" ? "dark" : p.tone === "light" ? "light" : "dark")} style={{ zoom: "var(--visual-zoom, 1)" }}>
                {visuals[i]}
              </div>
            </div>
            <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </article>
        </section>
      ))}
    </div>
  );
}
