"use client";

import { useEffect, useRef, useState } from "react";
import { useWhileActive } from "@/hooks/useWhileActive";
import MorphStage from "@/components/marketing/landing/MorphStage";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, UserPlus, X } from "lucide-react";
import Em from "@/components/brand/Em";
import UserAvatar from "@/components/shared/UserAvatar";
import { Container, SectionLabel } from "@/components/marketing/primitives";
import {
  MockAppBar,
  MockChatHeader,
  MockComposer,
  MockConversationRow,
  MockListHeader,
  MockMessage,
  MockReadReceipt,
  MockTempChip,
  formatStealthRemaining,
} from "@/components/marketing/demo/RealUI";
import { toCiphertext } from "@/lib/marketing/cipher";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { useWhileActive } from "@/hooks/useWhileActive";

/* ---------- the six screens: every one is real app UI from the RealUI kit ---------- */

const SEALED_THREAD = [
  { mine: false, text: "what's the door code?" },
  { mine: true, text: "4471. delete this after 🙏" },
  { mine: false, text: "done. see you at 7" },
];

/** Chapter 1. The chat is real; the x-ray (ciphertext) state is an illustration, labelled outside the phone. */
export function ScreenSealed({ xray }: { xray: boolean }) {
  return (
    <>
      <MockAppBar />
      <MockChatHeader name="noor.k" status="Online" showBack />
      <div className="flex flex-1 flex-col justify-end py-3">
        {SEALED_THREAD.map((m, i) => (
          <MockMessage key={m.text} mine={m.mine} showAvatar={!m.mine} footer={i === 1 ? <MockReadReceipt at="9:12 PM" /> : undefined}>
            {xray ? <span className="break-all font-mono text-xs opacity-80">{toCiphertext(m.text)}</span> : m.text}
          </MockMessage>
        ))}
      </div>
      <MockComposer readOnly />
    </>
  );
}

/** Chapter 2: a stealth message as MessageBubble shows it: amber, EyeOff countdown, then blanked. */
export function ScreenGone({ active }: { active: boolean }) {
  const reduce = usePrefersReducedMotion();
  // 7s left → 0, two seconds expired, repeat.
  const [tick, setTick] = useState(0);
  useWhileActive(active && !reduce, 1000, () => setTick((t) => t + 1));
  const phase = tick % 9;
  const expired = phase >= 7;
  return (
    <>
      <MockAppBar />
      <MockChatHeader name="maya" status="Online" showBack />
      <div className="flex flex-1 flex-col justify-end py-3">
        <MockMessage showAvatar>new wifi password?</MockMessage>
        <MockMessage mine stealth={expired ? "expired" : { remaining: formatStealthRemaining((7 - phase) * 1000) }}>
          otter-lantern-42
        </MockMessage>
      </div>
      <MockComposer readOnly stealth duration="1m" />
    </>
  );
}

/** Chapter 3: app/(main)/message-requests/page.tsx. */
export function ScreenInvited() {
  const requests = [
    { name: "priya", aid: "aid_Pr1y4Xk9", preview: "hey! got your AID from the meetup 👋" },
    { name: "jon.d", aid: "aid_J0nD8eQ2", preview: "is this still the right AID for the event?" },
  ];
  return (
    <>
      <MockAppBar notifications={2} />
      <div className="shrink-0 border-b border-border/30 p-4">
        <p className="font-display text-xl font-semibold">Message Requests</p>
        <p className="mt-1 text-xs text-muted-foreground">Messages from people you haven&apos;t connected with yet.</p>
      </div>
      <div className="flex-1">
        {requests.map((r) => (
          <div key={r.aid} className="group flex items-center gap-3 border-b border-border/20 px-4 py-3">
            <UserAvatar name={r.name} alt={r.name} className="h-11 w-11" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{r.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">From @{r.aid}</p>
              <p className="truncate text-xs text-muted-foreground">{r.preview}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="flex h-8 items-center gap-1 rounded-lg bg-primary/10 px-3 text-xs font-medium text-primary">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Accept
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground">
                <X className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/** Chapter 4: components/groups/GroupSettings.tsx (join-request setting + Join Requests). */
export function ScreenGrouped() {
  return (
    <>
      <MockAppBar />
      <MockChatHeader name="Design crit" group showBack />
      <div className="flex-1 space-y-6 p-4">
        <div className="flex w-full items-center justify-between rounded-xl border border-border/30 bg-muted/40 p-3">
          <div>
            <p className="text-sm font-medium">Require join requests</p>
            <p className="text-xs text-muted-foreground">New members need approval to join</p>
          </div>
          <span className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-500" aria-hidden="true">
            <span className="absolute left-0.5 h-5 w-5 translate-x-5 rounded-full bg-white shadow-sm" />
          </span>
        </div>
        <div className="space-y-4 border-t border-border/30 pt-6">
          <p className="font-display font-semibold">Join Requests</p>
          {[
            { name: "priya", aid: "aid_Pr1y4Xk9" },
            { name: "leo", aid: "aid_Le0b8Wz2" },
          ].map((r) => (
            <div key={r.aid} className="rounded-xl border border-border/30 bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-sm font-medium text-secondary-foreground">
                  {r.name[0].toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{r.name}</p>
                  <p className="text-xs text-muted-foreground">@{r.aid}</p>
                </div>
                <div className="flex gap-2">
                  <span className="rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground">Approve</span>
                  <span className="rounded-lg bg-muted px-3 py-1.5 text-sm">Reject</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/** Chapter 5: the real mobile list, where a temporary participant carries the TEMPORARY badge. */
export function ScreenTemporary() {
  return (
    <>
      <MockAppBar />
      <MockListHeader readOnly />
      <div className="flex-1">
        <MockConversationRow name="guest_7f2k" preview="hi! trying this out before signing up" time="now" unread={1} temporary />
        <MockConversationRow name="maya" preview="Ship it Friday?" time="12m" presence="online" />
        <MockConversationRow name="jamiechen" preview="You: Same place at 12:30?" time="1h" presence="offline" />
      </div>
    </>
  );
}

/** Chapter 6: components/admin/ReportDetail.tsx. For an E2EE message the snapshot's content is empty. */
export function ScreenReported() {
  return (
    <>
      <MockAppBar />
      <div className="flex-1 space-y-3 p-4">
        <div className="space-y-3 rounded-2xl border border-border/30 bg-muted/30 p-4">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold">Report Details</p>
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400">pending</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              ["Target Type", "Message"],
              ["Reason", "Harassment"],
              ["Reported By", "maya"],
              ["Date", "11/29/2026, 9:41 PM"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-muted-foreground">{k}</p>
                <p className="font-medium">{v}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2 rounded-2xl border border-border/30 bg-muted/30 p-4">
          <p className="text-sm font-semibold">Message Snapshot</p>
          <div className="space-y-1 rounded-xl border border-border/30 bg-background/60 p-3 text-sm">
            <p className="text-xs text-muted-foreground">
              From <span className="text-foreground/70">guest_7f2k</span> · 11/29/2026, 9:38 PM
            </p>
            <p className="min-h-5" />
          </div>
        </div>
        <div className="space-y-3 rounded-2xl border border-border/30 bg-muted/30 p-4">
          <p className="text-sm font-semibold">Actions</p>
          <div className="flex gap-2">
            <span className="flex-1 rounded-lg bg-primary py-2 text-center text-sm font-medium text-primary-foreground">Resolve</span>
            <span className="flex-1 rounded-lg bg-muted py-2 text-center text-sm">Dismiss</span>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- chapters ---------- */

interface Chapter {
  id: string;
  name: string;
  word: string;
  line: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
  { id: "sealed", name: "Encryption", word: "Sealed.", line: "Message text is end-to-end encrypted. Our servers only ever hold ciphertext.", label: "A chat with noor.k, flipping to the ciphertext our server stores." },
  { id: "gone", name: "Stealth", word: "Gone.", line: "Set a timer from 1 minute to 24 hours. When it ends, the message is gone for both of you.", label: "A stealth message counting down, then blanked out once it expires." },
  { id: "invited", name: "Requests", word: "Invited.", line: "Strangers land in Message Requests. Nothing reaches your chats until you accept.", label: "The Message Requests screen with two requests to accept or ignore." },
  { id: "grouped", name: "Groups", word: "Grouped.", line: "Turn on join requests and approve every new member yourself.", label: "Group settings with join requests required and two people waiting for approval." },
  { id: "temporary", name: "Temporary", word: "24h.", line: "No email, no password: a session that lasts 24 hours. Claim it to keep it.", label: "The conversation list with a temporary account marked TEMPORARY." },
  { id: "reported", name: "Moderation", word: "Reported.", line: "Moderators work from the report. For encrypted chats, the message snapshot is empty.", label: "A moderator's report view whose message snapshot is empty because the message was encrypted." },
];

const N = CHAPTERS.length;
const EASE = "cubic-bezier(0.23,1,0.32,1)";

/** Live session clock for the chapter-5 callout, in the app's own h:mm:ss format. */
export function TempCallout({ active }: { active: boolean }) {
  const reduce = usePrefersReducedMotion();
  const [left, setLeft] = useState(24 * 3600 - 2);
  useWhileActive(active && !reduce, 1000, () => setLeft((s) => (s > 0 ? s - 1 : 24 * 3600 - 1)));
  return (
    <span className="flex items-center gap-2">
      <MockTempChip remaining={formatStealthRemaining(left * 1000)} />
      <span>On desktop, in the top bar</span>
    </span>
  );
}

/**
 * (02) Features as pinned scroll storytelling: the phone stays put while six chapters play
 * through it. Every screen is built from the real app's UI (RealUI kit). Annotations that aren't
 * app UI (the x-ray toggle, the desktop chip, the moderation note) sit outside the phone.
 */
export default function FeatureScroller() {
  const root = useRef<HTMLElement>(null);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();
  const [xray, setXray] = useState(false);
  useWhileActive(active === 0 && !reduce, 2400, () => setXray((v) => !v));

  useGSAP(
    () => {
      const track = root.current?.querySelector<HTMLElement>("[data-track]");
      if (!track) return;
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const pos = self.progress * N;
          const index = Math.min(N - 1, Math.floor(pos));
          setActive((prev) => (prev === index ? prev : index));
          // Progress fills are written straight to the DOM: no React render per scroll frame.
          fills.current.forEach((el, i) => {
            if (el) el.style.transform = `scaleX(${Math.max(0, Math.min(1, pos - i))})`;
          });
        },
      });
    },
    { scope: root },
  );

  const jumpTo = (i: number) => {
    const track = root.current?.querySelector<HTMLElement>("[data-track]");
    if (!track) return;
    const span = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY + (span * (i + 0.5)) / N;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const [stageZoom, setStageZoom] = useState(1);
  useEffect(() => {
    const fit = () => setStageZoom(window.innerWidth >= 1024 ? 1 : Math.min(1, (window.innerWidth - 48) / 480));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const chapter = CHAPTERS[active];
  const captions: (React.ReactNode | null)[] = [
    <span key="c0" className="flex items-center gap-2">
      <span className={cn("h-1.5 w-1.5 rounded-full", xray ? "bg-primary" : "bg-foreground/40")} />
      {xray ? "X-ray: what our server stores" : "What you and noor.k see"}
    </span>,
    null,
    null,
    null,
    <TempCallout key="c4" active={active === 4} />,
    <span key="c5">The snapshot is blank: moderators never get encrypted text.</span>,
  ];

  return (
    <section ref={root} aria-labelledby="features-heading" className="relative">
      <div data-track style={{ height: `calc(${N} * 80svh + 100svh)` }}>
        <div className="sticky top-0 flex h-svh items-center overflow-hidden">
          <Container className="grid h-full grid-rows-[auto_1fr] gap-4 py-20 sm:py-24 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-8 lg:py-0 [&>*]:min-w-0">
            {/* Copy column */}
            <div className="lg:col-span-6">
              <SectionLabel index="02">Features</SectionLabel>
              <h2 id="features-heading" className="mt-4 hidden text-2xl font-semibold tracking-[-0.03em] text-muted-foreground sm:block">
                Does everything. <Em className="text-foreground">Knows nothing.</Em>
              </h2>

              <p data-chapter-readout className="mt-6 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground sm:mt-10" aria-live="polite">
                <span className="text-foreground">{String(active + 1).padStart(2, "0")}</span> / {String(N).padStart(2, "0")} · {chapter.name}
              </p>

              {/* Giant word: every word stacked in one cell; the active one is in view, others wait above or below. */}
              <div className="mt-2 grid overflow-hidden pb-[0.12em]">
                {CHAPTERS.map((c, i) => (
                  <span
                    key={c.id}
                    aria-hidden={i !== active}
                    className="[grid-area:1/1] text-[clamp(3.5rem,11vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.06em] transition-[translate,opacity] duration-700"
                    style={{
                      transitionTimingFunction: EASE,
                      translate: `0 ${i === active ? 0 : i < active ? -105 : 105}%`,
                      opacity: i === active ? 1 : 0,
                    }}
                  >
                    {c.word}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid max-w-md">
                {CHAPTERS.map((c, i) => (
                  <p
                    key={c.id}
                    aria-hidden={i !== active}
                    className="[grid-area:1/1] text-pretty text-lg leading-snug text-muted-foreground transition-opacity"
                    // Asymmetric: the old line leaves fast, the new one arrives after it, so they never overlap.
                    style={
                      i === active
                        ? { opacity: 1, transitionDuration: "400ms", transitionDelay: "150ms" }
                        : { opacity: 0, transitionDuration: "150ms", transitionDelay: "0ms" }
                    }
                  >
                    {c.line}
                  </p>
                ))}
              </div>

              {/* Segmented progress: also the chapter navigation. */}
              <div className="mt-8 flex max-w-md gap-1.5" role="group" aria-label="Feature chapters">
                {CHAPTERS.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-label={`Show ${c.name}`}
                    aria-current={i === active ? "step" : undefined}
                    className="group relative h-6 flex-1"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-foreground/15 transition-colors group-hover:bg-foreground/30">
                      <span
                        ref={(el) => {
                          fills.current[i] = el;
                        }}
                        className="block h-full origin-left rounded-full bg-primary"
                        style={{ transform: "scaleX(0)" }}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Phone column: the phone stays; the screen changes. */}
            <div className="relative flex min-h-0 flex-col items-center justify-start lg:col-span-6 lg:justify-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-mono text-[clamp(10rem,26vw,24rem)] font-medium leading-none tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_color-mix(in_oklch,var(--foreground)_12%,transparent)]"
              >
                {String(active + 1).padStart(2, "0")}
              </span>
              <div className="flex w-full items-center justify-center lg:h-[440px]">
                {/* zoom (not scale) so the stage's real footprint shrinks with the screen and never clips. */}
                <div style={{ zoom: stageZoom }}>
                  <MorphStage active={active} xray={active === 0 && xray} />
                </div>
              </div>
              {/* Caption: annotations that aren't app UI live here, never inside the phone. */}
              <div className="relative mt-6 grid min-h-8 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                {captions.map((c, i) => (
                  <div
                    key={i}
                    aria-hidden={i !== active}
                    className="[grid-area:1/1] flex justify-center transition-opacity"
                    style={i === active ? { opacity: 1, transitionDuration: "400ms", transitionDelay: "150ms" } : { opacity: 0, transitionDuration: "150ms" }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
