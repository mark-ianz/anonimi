"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Mail, Phone } from "lucide-react";
import { lead, titleLg } from "@/components/marketing/primitives";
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
    <div className={cn("overflow-hidden rounded-[1.75rem] border border-border bg-card text-foreground", className)}>
      {children}
    </div>
  );
}

/** the same chat twice: what you see in front, what our server stores behind it. */
function VisualEncryption() {
  return (
    <div className="relative h-[420px] w-[560px]">
      <div className="absolute right-3 top-2 rotate-[4deg] opacity-80">
        <p className="mb-2 text-right text-base font-semibold">What our server stores</p>
        <Surface className="h-[290px] w-[420px]">
          <Sealed xray />
        </Surface>
      </div>
      <div className="absolute bottom-2 left-3 -rotate-[3deg]">
        <Surface className="h-[290px] w-[420px]">
          <Sealed xray={false} />
        </Surface>
        <p className="mt-2 text-base font-semibold">What you and noor.k see</p>
      </div>
    </div>
  );
}

/** the details other apps ask for, redacted, then the profile card people actually see. */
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

/** the desktop chat, read receipt and typing included. */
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

/** the requests banner as it appears in your chat list, and the sheet it opens. */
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

/** attachments, big, as the chat shows them. */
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

/** the stealth bubble, and the composer control that set it. */
function VisualStealth({ active }: { active: boolean }) {
  return (
    <div className="flex w-[420px] flex-col items-center gap-6">
      <div className="h-[136px] w-[380px] overflow-hidden rounded-[68px] border border-border bg-card text-foreground">
        <Gone active={active} />
      </div>
      <Surface className="w-full">
        <MockComposer readOnly stealth duration="1m" />
      </Surface>
    </div>
  );
}

/** the session clock, and the chip the desktop top bar shows. */
function VisualTemporary({ active }: { active: boolean }) {
  const reduce = usePrefersReducedMotion();
  const [left, setLeft] = useState(24 * 3600 - 2);
  useWhileActive(active && !reduce, 1000, () => setLeft((s) => (s > 0 ? s - 1 : 24 * 3600 - 1)));
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="h-[330px] w-[330px] overflow-hidden rounded-full border border-border bg-card text-foreground">
        <Temporary active={active} />
      </div>
      {/* The chip as it really appears: on the app's top bar (desktop). */}
      <div className="dark flex items-center gap-3 rounded-2xl border border-border bg-background/95 px-4 py-2.5 text-foreground">
        <MockTempChip remaining={formatStealthRemaining(left * 1000)} />
        <span className="text-sm text-muted-foreground">Desktop top bar</span>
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
      <p className="text-base font-semibold">Blank snapshot: moderators never get encrypted text</p>
    </div>
  );
}

/* ---------- panels ---------- */

interface Panel {
  id: string;
  name: string;
  title: string;
  line: string;
  label: string;
}

const PANELS: Panel[] = [
  { id: "encryption", name: "Encryption", title: "Sealed end to end.", line: "A key per conversation. Message text is ciphertext everywhere but your devices.", label: "A chat flipping between what you see and the ciphertext our server stores." },
  { id: "identity", name: "Identity", title: "An ID, not a number.", line: "Sign up with an email nobody sees. People find you by @aid, never your phone.", label: "Your profile card showing a username and @aid, with contacts listed by AID." },
  { id: "messaging", name: "Messaging", title: "Down to the tick.", line: "Typing, read receipts and replies in real time, on every device.", label: "A chat with a read receipt and a typing indicator." },
  { id: "requests", name: "Requests", title: "Invite only.", line: "Strangers land in Message Requests. You decide who gets in.", label: "The Message Requests screen with two requests." },
  { id: "groups", name: "Groups", title: "Groups with a door.", line: "Require join requests and approve every new member yourself.", label: "Group settings with join requests required and two people waiting." },
  { id: "media", name: "Media", title: "Send the whole thing.", line: "Photos, video and files right in the chat. (Files aren't end-to-end encrypted.)", label: "A chat with a PDF and a ZIP attachment." },
  { id: "stealth", name: "Stealth", title: "Here, then gone.", line: "Pick 1 minute to 24 hours. When the timer ends, it's gone for both of you.", label: "A stealth message counting down and then blanked." },
  { id: "temporary", name: "Temporary", title: "24 hours, no sign‑up.", line: "No email, no password. Claim the account before it expires to keep it.", label: "The conversation list with a temporary account badge." },
  { id: "moderation", name: "Moderation", title: "Safety, sealed.", line: "Moderators work from reports. For encrypted chats the snapshot is blank.", label: "A moderator's report with an empty message snapshot." },
];

/** Where each pane goes when its screen is uncovered, so no two neighbours leave the same way. */
const exits = [
  { xPercent: 101 },
  { xPercent: -101 },
  { yPercent: -101 },
];

/** Nine rows. Each screen waits behind fluted glass, and the pane slides off as you reach it. */
export default function FeatureStack() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // The screens have fixed widths (up to 560px), so they shrink to fit their panel.
  useEffect(() => {
    const el = root.current;
    const panel = el?.querySelector<HTMLElement>("[data-panel]");
    if (!el || !panel) return;
    const fit = new ResizeObserver(() => el.style.setProperty("--visual-zoom", String(Math.min(1, (panel.clientWidth - 24) / 590))));
    fit.observe(panel);
    return () => fit.disconnect();
  }, []);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel, i) => {
        ScrollTrigger.create({ trigger: panel, start: "top 60%", end: "bottom 40%", onToggle: (self) => self.isActive && setActive(i) });
      });
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel, i) => {
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: panel, start: "top 82%", end: "center 52%", scrub: 0.3 } })
            .fromTo(panel.querySelector("[data-cover]"), { xPercent: 0, yPercent: 0 }, exits[i % exits.length], 0)
            .fromTo(panel.querySelector("[data-screen]"), { scale: 0.93 }, { scale: 1 }, 0);
        });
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
    <div ref={root}>
      {PANELS.map((p, i) => (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="grid scroll-mt-20 gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-24">
          <div className="lg:sticky lg:top-[30svh] lg:self-start">
            <h2 id={`${p.id}-title`} className={titleLg}>
              {p.title}
            </h2>
            <p className={cn(lead, "mt-4 max-w-[34ch]")}>{p.line}</p>
          </div>
          <div data-panel role="group" aria-label={p.label} className="relative grid min-h-[20rem] place-items-center overflow-hidden rounded-3xl bg-pub-mist py-10 sm:min-h-[34rem]">
            <div data-screen>
              <div className="dark [zoom:var(--visual-zoom,1)]">{visuals[i]}</div>
            </div>
            <div data-cover aria-hidden="true" className="fluted absolute inset-0 motion-reduce:hidden" />
          </div>
        </section>
      ))}
    </div>
  );
}

/** The nine names, as links to their rows. */
export const featureLinks = PANELS.map(({ id, name }) => ({ id, name }));
