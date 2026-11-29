"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Check, Flag, Lock, Timer, X } from "lucide-react";
import { Container, SectionLabel } from "@/components/marketing/primitives";
import Redacted from "@/components/marketing/Redacted";
import { cn } from "@/lib/utils";

function Tile({
  title,
  body,
  className,
  children,
}: {
  title: string;
  body?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <article className={cn("flex flex-col overflow-hidden rounded-3xl border border-border bg-card", className)}>
      <div className="flex min-h-56 flex-1 items-center justify-center bg-muted/60 p-6 sm:p-8">{children}</div>
      <div className="border-t border-border px-6 py-5 sm:px-7">
        <h3 className="text-lg font-semibold tracking-[-0.02em]">{title}</h3>
        {body && <p className="mt-1.5 max-w-md text-pretty leading-relaxed text-muted-foreground">{body}</p>}
      </div>
    </article>
  );
}

/* --- Tile visuals: small pieces of the real product, not icons --- */

export function CipherVisual() {
  return (
    <div className="grid w-full max-w-xl items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
      <div className="justify-self-start rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
        See you at the north entrance
      </div>
      <div className="flex items-center gap-2 justify-self-center font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted-foreground">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Server</span>
      </div>
      <div className="justify-self-end break-all rounded-2xl border border-border bg-card px-4 py-2.5 font-mono text-xs leading-relaxed text-muted-foreground">
        9f2c·a17e·04bd·e3c9·7a51·c0d2·88f1
      </div>
    </div>
  );
}

function formatCountdown(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function CountdownVisual() {
  const reduce = usePrefersReducedMotion();
  const [seconds, setSeconds] = useState(24 * 3600 - 1);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 24 * 3600 - 1)), 1000);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div className="text-center">
      <p className="font-mono text-[clamp(2.25rem,5vw,3.5rem)] font-medium tabular-nums tracking-[-0.04em]">
        {formatCountdown(seconds)}
      </p>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Left on this session</p>
    </div>
  );
}

export function StealthVisual() {
  return (
    <div className="w-full max-w-xs space-y-2">
      <div className="rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3 text-sm">
        Wi-Fi password is <span className="font-mono">otter-lantern-42</span>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full origin-left animate-[stealth_8s_linear_infinite] rounded-full bg-foreground" />
        </div>
      </div>
      <div className="flex items-center gap-1.5 pl-1 font-mono text-[0.7rem] text-muted-foreground">
        <Timer className="h-3 w-3" aria-hidden="true" />
        Deletes for both of you
      </div>
    </div>
  );
}

export function RequestVisual() {
  return (
    <div className="w-full max-w-xs rounded-2xl border border-border bg-card p-4 shadow-soft">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary font-mono text-[0.65rem]">NK</span>
        <div className="min-w-0">
          <p className="text-sm font-medium">noor.k</p>
          <p className="font-mono text-[0.7rem] text-muted-foreground">aid_Q7m2Lx0b</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">wants to send you a message</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <span className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border text-sm">
          <X className="h-3.5 w-3.5" aria-hidden="true" /> Decline
        </span>
        <span className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-foreground text-sm text-background">
          <Check className="h-3.5 w-3.5" aria-hidden="true" /> Accept
        </span>
      </div>
    </div>
  );
}

export function RolesVisual() {
  const members = [
    { name: "maya", role: "Owner" },
    { name: "alexrivera", role: "Admin" },
    { name: "leo", role: "Member" },
    { name: "priya", role: "Pending" },
  ];
  return (
    <ul className="w-full max-w-xs divide-y divide-border rounded-2xl border border-border bg-card">
      {members.map((m) => (
        <li key={m.name} className="flex items-center justify-between px-4 py-2.5 text-sm">
          <span>{m.name}</span>
          <span
            className={cn(
              "font-mono text-[0.7rem] uppercase tracking-[0.06em]",
              m.role === "Owner" ? "text-primary" : "text-muted-foreground",
            )}
          >
            {m.role}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ReportVisual() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-medium">
          <Flag className="h-3.5 w-3.5" aria-hidden="true" /> Report #2291
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-muted-foreground">Moderator view</span>
      </div>
      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Reported</dt>
          <dd className="font-mono">aid_Zp40tW9c</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Reason</dt>
          <dd>Harassment</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Message</dt>
          <dd>
            <Redacted label="encrypted, not readable">encrypted contents here</Redacted>
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function Bento() {
  return (
    <section aria-labelledby="bento-heading" className="py-24 sm:py-36">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <SectionLabel index="02" className="lg:col-span-3 lg:pt-4">
            Features
          </SectionLabel>
          <h2
            id="bento-heading"
            className="text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] lg:col-span-9"
          >
            Does everything. <span className="text-muted-foreground">Knows nothing.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-6">
          <Tile
            className="md:col-span-4"
            title="Encrypted. Even from us."
          >
            <CipherVisual />
          </Tile>
          <Tile
            className="md:col-span-2"
            title="No account? 24 hours free."
          >
            <CountdownVisual />
          </Tile>
          <Tile
            className="md:col-span-2"
            title="Stealth messages"
          >
            <StealthVisual />
          </Tile>
          <Tile
            className="md:col-span-2"
            title="Requests, not spam"
          >
            <RequestVisual />
          </Tile>
          <Tile
            className="md:col-span-2"
            title="Groups with roles"
          >
            <RolesVisual />
          </Tile>
          <Tile
            className="md:col-span-6 md:[&>div:first-child]:min-h-72"
            title="Moderation that can't read your texts"
          >
            <ReportVisual />
          </Tile>
        </div>
      </Container>
    </section>
  );
}
