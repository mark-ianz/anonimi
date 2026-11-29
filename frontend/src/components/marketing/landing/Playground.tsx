"use client";

import { useEffect, useRef, useState } from "react";
import Em from "@/components/brand/Em";
import { Container, SectionLabel } from "@/components/marketing/primitives";
import {
  MockChatHeader,
  MockComposer,
  MockMessage,
  MockReadReceipt,
  TypingIndicator,
  durationToMs,
  formatStealthRemaining,
  type BubblePosition,
  type StealthDuration,
} from "@/components/marketing/demo/RealUI";
import { toCiphertext } from "@/lib/marketing/cipher";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/*
 * (03) Try it: the real chat UI (RealUI kit), working locally. The "Server sees" switch is an
 * x-ray illustration, so it sits above the app window, never inside it. Nothing leaves the browser.
 */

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

export default function Playground() {
  const reduce = usePrefersReducedMotion();
  const [serverView, setServerView] = useState(false);
  const [stealth, setStealth] = useState(false);
  const [duration, setDuration] = useState<StealthDuration>("1m");
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<DemoMessage[]>([{ id: 1, mine: false, text: "what's the door code again?" }]);
  const nextId = useRef(2);
  const replyIndex = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const now = useNow(messages.some((m) => m.expiresAt));

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, typing, reduce]);

  function send() {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [
      ...m.slice(-6),
      { id: nextId.current++, mine: true, text, expiresAt: stealth ? Date.now() + durationToMs(duration) : undefined },
    ]);
    setDraft("");
    timers.current.push(window.setTimeout(() => setTyping(true), 500));
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        const reply = replies[replyIndex.current++ % replies.length];
        setMessages((m) => [...m.slice(-6), { id: nextId.current++, mine: false, text: reply }]);
      }, 1700),
    );
  }

  const positionOf = (i: number): BubblePosition => {
    const prevSame = messages[i - 1]?.mine === messages[i].mine;
    const nextSame = messages[i + 1]?.mine === messages[i].mine;
    return prevSame && nextSame ? "middle" : nextSame ? "first" : prevSame ? "last" : "single";
  };
  const lastMine = messages.map((m) => m.mine).lastIndexOf(true);

  return (
    <section aria-labelledby="playground-heading" className="py-24 sm:py-36">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <SectionLabel index="03">Try it</SectionLabel>
            <h2 id="playground-heading" className="mt-6 text-[clamp(2.5rem,5.5vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
              Send one. <Em className="text-muted-foreground">Then look at what we see.</Em>
            </h2>
            <p className="mt-6 max-w-sm text-muted-foreground">
              This is the real chat screen. Try Stealth with the eye button, then flip to what our server stores.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {/* Illustration control: outside the app window on purpose. */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                {serverView ? "X-ray: what our server stores" : "What you and noor.k see"}
              </span>
              <div role="radiogroup" aria-label="View" className="relative grid shrink-0 grid-cols-2 rounded-full bg-muted p-1 text-xs font-medium">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-foreground transition-[translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{ translate: serverView ? "100% 0" : "0 0" }}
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
                      "relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 transition-colors duration-200 sm:px-3",
                      serverView === opt.value ? "text-background" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* The app window: real chat UI only. */}
            <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-elevated">
              <MockChatHeader name="noor.k" status={typing ? "typing…" : "Online"} />
              <div ref={listRef} aria-live="polite" className="flex h-80 flex-col overflow-y-auto py-3">
                <div className="mt-auto" />
                {messages.map((m, i) => {
                  const pos = positionOf(i);
                  const stealthState =
                    m.expiresAt === undefined
                      ? undefined
                      : m.expiresAt <= now
                        ? ("expired" as const)
                        : { remaining: formatStealthRemaining(m.expiresAt - now) };
                  return (
                    <MockMessage
                      key={m.id}
                      mine={m.mine}
                      position={pos}
                      showAvatar={!m.mine && (pos === "single" || pos === "last")}
                      stealth={stealthState}
                      footer={m.mine && i === lastMine ? <MockReadReceipt at={i === messages.length - 1 ? undefined : "just now"} /> : undefined}
                    >
                      {serverView ? <span className="break-all font-mono text-xs opacity-80">{toCiphertext(m.text)}</span> : m.text}
                    </MockMessage>
                  );
                })}
                {typing && <TypingIndicator users={[{ userId: "noor", username: "noor.k" }]} />}
              </div>
              <MockComposer
                inputId="playground-input"
                label="Message noor.k"
                value={draft}
                onChange={setDraft}
                onSend={send}
                stealth={stealth}
                onToggleStealth={() => setStealth((s) => !s)}
                duration={duration}
                onDuration={setDuration}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
