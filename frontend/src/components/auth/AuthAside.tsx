"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Glass from "@/components/marketing/Glass";
import { titleXl } from "@/components/marketing/primitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { newcomer, passerby, regular } from "@/lib/marketing/people";
import { cn } from "@/lib/utils";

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
    <span aria-label="24 hours" className="tabular-nums">
      {format(left)}
    </span>
  );
}

/** Left side of the sign-in pages: someone behind the glass, and all that can be known about them. */
export default function AuthAside() {
  const pathname = usePathname();
  const [people, words] = pathname.startsWith("/temporary")
    ? [passerby, <Countdown key="t" />]
    : pathname.startsWith("/register")
      ? [newcomer, "aid_a8F3kP29"]
      : [regular, "You again."];
  return (
    <Glass people={people} follow className="flex h-full min-h-[34rem] items-end rounded-3xl p-10">
      <p className={cn(titleXl, "relative w-fit rounded-3xl bg-pub-ink px-7 py-5 text-[clamp(1.75rem,3vw,2.75rem)] text-white")}>{words}</p>
    </Glass>
  );
}
