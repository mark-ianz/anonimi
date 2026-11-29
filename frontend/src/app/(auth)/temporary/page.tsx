"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowUpRight, ImageIcon, Lock, Timer } from "lucide-react";
import api from "@/lib/api";
import { useAuthStore } from "@/stores/authStore";
import type { AuthUser } from "@/types/user";
import { sanitizeAuthRedirect } from "@/lib/authRedirect";
import Em from "@/components/brand/Em";

const FACTS = [
  { icon: Timer, text: "Lasts 24 hours" },
  { icon: Lock, text: "Same end-to-end encryption" },
  { icon: ImageIcon, text: "1 media upload until you claim it" },
];

export default function TemporaryAccountPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Read on click: the value is only needed when navigating, so it never has to live in state.
  const redirectTarget = () => sanitizeAuthRedirect(new URLSearchParams(window.location.search).get("redirect"));

  const handleStartTemporary = async () => {
    if (isCreating) return;
    setError(null);
    setIsCreating(true);
    try {
      const res = await api.post("/auth/temporary");
      const { accessToken, refreshToken, user } = res.data.data as {
        accessToken: string;
        refreshToken: string;
        user: AuthUser;
      };
      setAuth(user, accessToken, refreshToken);
      router.replace(redirectTarget());
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: { message?: string } } } })?.response?.data?.error?.message ??
        "Couldn't start a session. Check your connection and try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-7 sm:p-9">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Temporary session</p>
      <h1 className="mt-5 text-4xl font-semibold leading-[0.95] tracking-[-0.045em]">Try anonimi for <Em className="whitespace-nowrap">24 hours.</Em></h1>
      <p className="mt-4 text-muted-foreground">
        No email, no password. Claim the account before time runs out to keep your chats.
      </p>

      <ul className="mt-7 border-t border-border">
        {FACTS.map((f) => (
          <li key={f.text} className="flex items-center gap-3 border-b border-border py-3 text-sm">
            <f.icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            {f.text}
          </li>
        ))}
      </ul>

      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleStartTemporary}
        disabled={isCreating}
        className="pressable group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
      >
        {isCreating ? "Starting…" : "Start my session"}
        {!isCreating && (
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        )}
      </button>
      <button
        type="button"
        onClick={() => router.push(`/register?redirect=${encodeURIComponent(redirectTarget())}`)}
        className="pressable mt-3 inline-flex h-12 w-full items-center justify-center rounded-full border border-border font-medium hover:bg-muted"
      >
        Create a full account instead
      </button>

      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
        By continuing you agree to the{" "}
        <Link href="/terms" className="underline underline-offset-2 hover:text-foreground">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
