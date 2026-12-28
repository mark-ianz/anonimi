"use client";

import { useEffect, useRef, useState } from "react";
import { Container, lead, titleLg } from "@/components/marketing/primitives";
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
 * Try it: the real chat UI (RealUI kit), working locally. The "Server sees" switch is an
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
  const [messages, setMessages] = useState<DemoMessage[]>([
    { id: 1, mine: true, text: "are we still on for tonight" },
    { id: 2, mine: false, text: "yes, 8pm. third floor" },
    { id: 3, mine: false, text: "what's the door code again?" },
  ]);
  const nextId = useRef(4);
  const replyIndex = useRef(0);
  /** The two views of the same chat: yours, and the server's. */
  const lists = useRef<(HTMLDivElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const now = useNow(messages.some((m) => m.expiresAt));

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    lists.current.forEach((l) => l?.scrollTo({ top: l.scrollHeight, behavior: reduce ? "auto" : "smooth" }));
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

  const thread = (server: boolean) => (
    <div
      ref={(el) => {
        lists.current[server ? 1 : 0] = el;
      }}
      aria-live={server === serverView ? "polite" : "off"}
      aria-hidden={server !== serverView}
      className="flex size-full flex-col overflow-y-auto py-3"
    >
      <div className="mt-auto" />
      {messages.map((m, i) => {
        const pos = positionOf(i);
        const stealthState =
          m.expiresAt === undefined ? undefined : m.expiresAt <= now ? ("expired" as const) : { remaining: formatStealthRemaining(m.expiresAt - now) };
        return (
          <MockMessage
            key={m.id}
            mine={m.mine}
            position={pos}
            showAvatar={!m.mine && (pos === "single" || pos === "last")}
            stealth={stealthState}
            footer={m.mine && i === lastMine ? <MockReadReceipt at={i === messages.length - 1 ? undefined : "just now"} /> : undefined}
          >
            {server ? <span className="break-all font-mono text-xs opacity-80">{toCiphertext(m.text)}</span> : m.text}
          </MockMessage>
        );
      })}
      {typing && <TypingIndicator users={[{ userId: "noor", username: "noor.k" }]} />}
    </div>
  );

  return (
    <section aria-labelledby="playground-heading" className="py-24 sm:py-36">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <h2 id="playground-heading" className={titleLg}>
              Send one. Then see what we see.
            </h2>
            <p className={cn(lead, "mt-5 max-w-[34ch]")}>Write anything, then slide the glass over it.</p>
            {/* Illustration control: outside the app window on purpose. */}
            <div role="radiogroup" aria-label="View" className="relative mt-9 grid w-full max-w-sm grid-cols-2 rounded-full bg-pub-mist p-1.5 text-base font-semibold">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-pub-ink transition-[translate] duration-[600ms] ease-in-out-strong",
                  serverView && "translate-x-full",
                )}
              />
              {[
                { label: "What you see", value: false },
                { label: "What we see", value: true },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  role="radio"
                  aria-checked={serverView === opt.value}
                  onClick={() => setServerView(opt.value)}
                  className={cn(
                    "relative z-10 whitespace-nowrap rounded-full px-3 py-3 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-pub-blue",
                    serverView === opt.value ? "text-white" : "text-pub-ink",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {/* The app window: real chat UI only. */}
            <div className="dark overflow-hidden rounded-3xl bg-background text-foreground">
              <MockChatHeader name="noor.k" status={typing ? "typing…" : "Online"} />
              <div className="relative h-96 overflow-hidden">
                <div className="absolute inset-0">{thread(false)}</div>
                <div
                  className={cn(
                    "absolute inset-0 bg-background transition-[clip-path] duration-[600ms] ease-in-out-strong",
                    serverView ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_0_100%)]",
                  )}
                >
                  {thread(true)}
                </div>
                {/* The pane that wipes one view into the other. */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 transition-[translate] duration-[600ms] ease-in-out-strong motion-reduce:hidden",
                    serverView ? "translate-x-0" : "translate-x-[calc(100%+8rem)]",
                  )}
                >
                  <div className="fluted absolute inset-y-0 right-full w-32" />
                </div>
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
