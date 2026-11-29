"use client";

import { useState } from "react";
import { Check, UserPlus, X } from "lucide-react";
import UserAvatar from "@/components/shared/UserAvatar";
import TemporaryAccountBadge from "@/components/shared/TemporaryAccountBadge";
import {
  MockChatHeader,
  MockMessage,
  MockReadReceipt,
  formatStealthRemaining,
} from "@/components/marketing/demo/RealUI";
import { useWhileActive } from "@/hooks/useWhileActive";
import { toCiphertext } from "@/lib/marketing/cipher";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/*
 * One shape that morphs between chapters: a chat window, a pill, a card, a roster, a circle, a sheet.
 * Width, height and radius transition (CSS, so a reversed scroll retargets instead of restarting);
 * the contents crossfade under a light blur. Everything inside is real app UI (RealUI kit).
 */

interface Shape {
  w: number;
  h: number;
  r: number;
}

const SHAPES: Shape[] = [
  { w: 440, h: 330, r: 28 }, // Sealed: a chat window
  { w: 380, h: 136, r: 68 }, // Gone: a pill holding one stealth bubble
  { w: 470, h: 196, r: 28 }, // Invited: a request row
  { w: 420, h: 300, r: 28 }, // Grouped: join requests
  { w: 330, h: 330, r: 165 }, // 24h: a circle
  { w: 410, h: 360, r: 22 }, // Reported: a report sheet
];

const SEALED = [
  { mine: false, text: "what's the door code?" },
  { mine: true, text: "4471. delete this after 🙏" },
  { mine: false, text: "done. see you at 7" },
];

export function Sealed({ xray }: { xray: boolean }) {
  return (
    <div className="flex h-full w-[440px] flex-col">
      <MockChatHeader name="noor.k" status="Online" />
      <div className="flex flex-1 flex-col justify-end pb-3">
        {SEALED.map((m, i) => (
          <MockMessage key={m.text} mine={m.mine} showAvatar={!m.mine} footer={i === 1 ? <MockReadReceipt at="9:12 PM" /> : undefined}>
            {xray ? <span className="break-all font-mono text-xs opacity-80">{toCiphertext(m.text)}</span> : m.text}
          </MockMessage>
        ))}
      </div>
    </div>
  );
}

export function Gone({ active }: { active: boolean }) {
  const reduce = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  useWhileActive(active && !reduce, 1000, () => setTick((t) => t + 1));
  const phase = tick % 9;
  const expired = phase >= 7;
  return (
    <div className="flex h-full w-[380px] items-center justify-center">
      <div className="w-full origin-center scale-[1.3]">
        <MockMessage mine stealth={expired ? "expired" : { remaining: formatStealthRemaining((7 - phase) * 1000) }} className="justify-center">
          otter-lantern-42
        </MockMessage>
      </div>
    </div>
  );
}

export function Invited() {
  return (
    <div className="flex h-full w-[470px] flex-col justify-center">
      <div className="border-b border-border/30 px-5 pb-3">
        <p className="font-display text-base font-semibold">Message Requests</p>
        <p className="mt-0.5 text-xs text-muted-foreground">Messages from people you haven&apos;t connected with yet.</p>
      </div>
      <div className="flex items-center gap-3 px-5 py-4">
        <UserAvatar name="priya" alt="priya" className="h-11 w-11" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">priya</p>
          <p className="truncate text-[11px] text-muted-foreground">From @aid_Pr1y4Xk9</p>
          <p className="truncate text-xs text-muted-foreground">hey! got your AID from the meetup 👋</p>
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
    </div>
  );
}

export function Grouped() {
  return (
    <div className="flex h-full w-[420px] flex-col justify-center gap-4 p-5">
      <div className="flex w-full items-center justify-between rounded-xl border border-border/30 bg-muted/40 p-3">
        <div>
          <p className="text-sm font-medium">Require join requests</p>
          <p className="text-xs text-muted-foreground">New members need approval to join</p>
        </div>
        <span className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-500" aria-hidden="true">
          <span className="absolute left-0.5 h-5 w-5 translate-x-5 rounded-full bg-white shadow-sm" />
        </span>
      </div>
      <p className="font-display font-semibold">Join Requests</p>
      {[
        { name: "priya", aid: "aid_Pr1y4Xk9" },
        { name: "leo", aid: "aid_Le0b8Wz2" },
      ].map((r) => (
        <div key={r.aid} className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/40 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-sm font-medium text-secondary-foreground">{r.name[0].toUpperCase()}</div>
          <div className="flex-1">
            <p className="text-sm font-medium">{r.name}</p>
            <p className="text-xs text-muted-foreground">@{r.aid}</p>
          </div>
          <span className="rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground">Approve</span>
          <span className="rounded-lg bg-muted px-3 py-1.5 text-sm">Reject</span>
        </div>
      ))}
    </div>
  );
}

export function Temporary({ active }: { active: boolean }) {
  const reduce = usePrefersReducedMotion();
  const [left, setLeft] = useState(24 * 3600 - 2);
  useWhileActive(active && !reduce, 1000, () => setLeft((s) => (s > 0 ? s - 1 : 24 * 3600 - 1)));
  return (
    <div className="flex h-full w-[330px] flex-col items-center justify-center gap-3 text-center">
      <TemporaryAccountBadge />
      <p className="font-mono text-[2.6rem] font-medium leading-none tracking-[-0.05em] tabular-nums">{formatStealthRemaining(left * 1000)}</p>
      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">Expires in {formatStealthRemaining(left * 1000)}</p>
    </div>
  );
}

export function Reported() {
  return (
    <div className="flex h-full w-[410px] flex-col justify-center gap-3 p-4">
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
    </div>
  );
}

const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";

export default function MorphStage({ active, xray, className }: { active: number; xray: boolean; className?: string }) {
  const shape = SHAPES[active];
  const contents = [
    <Sealed key="0" xray={xray} />,
    <Gone key="1" active={active === 1} />,
    <Invited key="2" />,
    <Grouped key="3" />,
    <Temporary key="4" active={active === 4} />,
    <Reported key="5" />,
  ];
  return (
    <div
      className={cn("relative overflow-hidden border border-border bg-card shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]", className)}
      style={{
        width: shape.w,
        height: shape.h,
        borderRadius: shape.r,
        transitionProperty: "width, height, border-radius",
        transitionDuration: "750ms",
        transitionTimingFunction: EASE_IN_OUT,
      }}
    >
      {contents.map((c, i) => (
        <div
          key={i}
          aria-hidden={i !== active}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: SHAPES[i].w,
            height: SHAPES[i].h,
            opacity: i === active ? 1 : 0,
            filter: i === active ? "blur(0px)" : "blur(8px)",
            scale: i === active ? "1" : "0.94",
            transitionProperty: "opacity, filter, scale",
            transitionDuration: i === active ? "500ms" : "250ms",
            transitionDelay: i === active ? "250ms" : "0ms",
            transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          {c}
        </div>
      ))}
    </div>
  );
}
