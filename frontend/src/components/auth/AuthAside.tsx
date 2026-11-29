"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import Redacted from "@/components/marketing/Redacted";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Em from "@/components/brand/Em";

const DAY = 24 * 3600;

function format(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

/** The session clock: what a temporary account actually is. Ticks from 24:00:00 as a preview. */
function Countdown() {
  const reduce = usePrefersReducedMotion();
  const [left, setLeft] = useState(DAY);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : DAY)), 1000);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Your session</p>
      <p
        aria-label="24 hours"
        className="mt-4 font-mono text-[clamp(3.5rem,7vw,6.5rem)] font-medium leading-none tracking-[-0.05em] tabular-nums"
      >
        {format(left)}
      </p>
      <div className="mt-6 h-1 w-full max-w-md overflow-hidden rounded-full bg-muted">
        <div
          className="h-full origin-left rounded-full bg-primary transition-transform duration-1000 ease-linear"
          style={{ transform: `scaleX(${left / DAY})` }}
        />
      </div>
      <p className="mt-6 max-w-sm text-lg text-muted-foreground">No email. No password. Keep it only if you want to.</p>
    </div>
  );
}

function IdentitySwap() {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">What people see</p>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="img" aria-label="Your phone number and email stay hidden; people see your AID.">
        <span aria-hidden="true" className="inline-flex h-11 items-center gap-2.5 rounded-full border border-border bg-card pl-3.5 pr-4">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <Redacted label="hidden">+1 415 555 0132</Redacted>
        </span>
        <span aria-hidden="true" className="inline-flex h-11 items-center gap-2.5 rounded-full border border-border bg-card pl-3.5 pr-4">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <Redacted label="hidden">alex.r@gmail.com</Redacted>
        </span>
      </div>
      <p className="mt-8 font-mono text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.04em] text-primary">aid_a8F3kP29</p>
      <p className="mt-6 max-w-sm text-lg text-muted-foreground">Your AID is waiting. It takes about a minute.</p>
    </div>
  );
}

function Tagline() {
  return (
    <h2 className="text-[clamp(3rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
      Say anything.
      <br />
      <Em className="text-primary">Reveal nothing.</Em>
    </h2>
  );
}

/** Left side of the sign-in pages: one visual that matches the step you're on. */
export default function AuthAside() {
  const pathname = usePathname();
  if (pathname.startsWith("/temporary")) return <Countdown />;
  if (pathname.startsWith("/register")) return <IdentitySwap />;
  return <Tagline />;
}
