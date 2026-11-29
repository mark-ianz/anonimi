"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Lock, SendHorizontal, Timer } from "lucide-react";
import { Container, SectionLabel } from "@/components/marketing/primitives";
import { cn } from "@/lib/utils";
import { toCiphertext } from "@/lib/marketing/cipher";

/*
 * An interactive demo of two features that are hard to explain in words:
 * - "Server sees": every message flips to ciphertext, which is all our servers ever hold.
 * - Stealth: a message with a timer that deletes itself.
 * Nothing leaves the browser.
 */

const STEALTH_SECONDS = 10;

interface DemoMessage {
  id: number;
  mine: boolean;
  text: string;
  /** Epoch ms when a stealth message expires. */
  expiresAt?: number;
}

const replies = ["got it 👀", "noted, deleting my copy too", "ok that's actually cool", "see you there"];


function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [active]);
  return now;
}

function Bubble({ message, serverView, now }: { message: DemoMessage; serverView: boolean; now: number }) {
  const remaining = message.expiresAt ? Math.max(0, message.expiresAt - now) : null;
  const expired = remaining === 0;

  return (
    <div className={cn("flex animate-message-appear", message.mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-snug transition-colors duration-200",
          message.mine ? "rounded-br-md" : "rounded-bl-md",
          expired
            ? "border border-dashed border-border bg-transparent italic text-muted-foreground"
            : serverView
              ? "border border-border bg-muted font-mono text-xs text-muted-foreground"
              : message.mine
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card",
        )}
      >
        {expired ? (
          "Message expired"
        ) : (
          <span className="break-all">{serverView ? toCiphertext(message.text) : message.text}</span>
        )}
        {remaining !== null && !expired && (
          <span className="mt-1.5 flex items-center gap-2">
            <Timer className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-current/20">
              <span
                className="block h-full origin-left rounded-full bg-current transition-transform duration-300 ease-linear"
                style={{ transform: `scaleX(${remaining / (STEALTH_SECONDS * 1000)})` }}
              />
            </span>
            <span className="font-mono text-[0.65rem] tabular-nums opacity-80">{Math.ceil(remaining / 1000)}s</span>
          </span>
        )}
      </div>
    </div>
  );
}

export default function Playground() {
  const reduce = usePrefersReducedMotion();
  const [serverView, setServerView] = useState(false);
  const [stealth, setStealth] = useState(true);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<DemoMessage[]>([
    { id: 1, mine: false, text: "what's the door code again?" },
  ]);
  const nextId = useRef(2);
  const replyIndex = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const hasTimers = messages.some((m) => m.expiresAt);
  const now = useNow(hasTimers);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, typing, reduce]);

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [
      ...m.slice(-5),
      { id: nextId.current++, mine: true, text, expiresAt: stealth ? Date.now() + STEALTH_SECONDS * 1000 : undefined },
    ]);
    setDraft("");
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      const reply = replies[replyIndex.current++ % replies.length];
      setMessages((m) => [...m.slice(-5), { id: nextId.current++, mine: false, text: reply }]);
    }, 1400);
  }

  return (
    <section aria-labelledby="playground-heading" className="py-24 sm:py-36">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <SectionLabel index="03">Try it</SectionLabel>
            <h2
              id="playground-heading"
              className="mt-6 text-[clamp(2.5rem,5.5vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]"
            >
              Send one. <span className="text-muted-foreground">Then look at what we see.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="overflow-hidden rounded-3xl border border-border bg-background shadow-elevated">
              {/* Header with the view switch */}
              <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary font-mono text-[0.6rem]">
                    NK
                  </span>
                  <span className="truncate text-sm font-semibold">{serverView ? "aid_Q7m2Lx0b" : "noor.k"}</span>
                </div>
                <div role="radiogroup" aria-label="View" className="relative grid shrink-0 grid-cols-2 rounded-full bg-muted p-1 text-xs font-medium">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                    style={{ transform: serverView ? "translateX(100%)" : "translateX(0)" }}
                  />
                  {[
                    { label: "You see", value: false },
                    { label: "Server sees", value: true },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      role="radio"
                      aria-checked={serverView === opt.value}
                      onClick={() => setServerView(opt.value)}
                      className={cn(
                        "relative z-10 rounded-full px-3 py-1.5 transition-colors duration-200",
                        serverView === opt.value ? "text-background" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Thread */}
              <div ref={listRef} aria-live="polite" className="flex h-80 flex-col gap-2 overflow-y-auto px-4 py-5">
                <div className="mb-auto flex justify-center pb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[0.7rem] text-muted-foreground">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    End-to-end encrypted
                  </span>
                </div>
                {messages.map((m) => (
                  <Bubble key={m.id} message={m} serverView={serverView} now={now} />
                ))}
                {typing && (
                  <div className="flex w-fit gap-1 rounded-full border border-border bg-card px-3 py-2.5" aria-label="noor.k is typing">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 150}ms` }} />
                    ))}
                  </div>
                )}
              </div>

              {/* Composer */}
              <form onSubmit={send} className="flex items-center gap-2 border-t border-border p-3">
                <button
                  type="button"
                  onClick={() => setStealth((s) => !s)}
                  aria-pressed={stealth}
                  aria-label={stealth ? "Stealth on: messages delete after 10 seconds" : "Stealth off"}
                  className={cn(
                    "pressable inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium",
                    stealth ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                  {stealth ? `${STEALTH_SECONDS}s` : "Off"}
                </button>
                <label htmlFor="playground-input" className="sr-only">
                  Message
                </label>
                <input
                  id="playground-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="It's 4471"
                  maxLength={80}
                  autoComplete="off"
                  className="h-10 min-w-0 flex-1 rounded-full border border-border bg-card px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  disabled={!draft.trim()}
                  className="pressable grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"
                >
                  <SendHorizontal className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
