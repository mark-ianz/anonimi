import { ChevronLeft, Lock, Paperclip, SendHorizontal, Timer } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * The mobile chat screen (ChatView + MessageBubble at phone width), rebuilt as a static
 * illustration: same tokens and bubble styles as the real app, demo data.
 */

interface Msg {
  mine?: boolean;
  text: string;
  stealth?: string;
}

const thread: Msg[] = [
  { text: "are you still coming tonight?" },
  { mine: true, text: "yes! what's the address?" },
  { text: "18 Calle Real, 3F. door code 4471", stealth: "0:58" },
  { mine: true, text: "got it 🙏" },
];

export default function PhonePreview({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="anonimi on a phone: an encrypted chat with noor.k, including a stealth message that deletes itself."
      className={cn(
        "relative h-[580px] w-[284px] shrink-0 rounded-[2.75rem] border border-white/10 bg-[oklch(0.1_0.004_265)] p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-background">
        {/* Status bar + island */}
        <div className="flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-[0.7rem] font-semibold">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <span className="flex gap-1">
            <span className="h-2.5 w-4 rounded-[3px] border border-foreground/70" />
          </span>
        </div>

        {/* Chat header */}
        <div className="flex items-center gap-2.5 border-b border-border px-3 pb-3">
          <ChevronLeft className="h-5 w-5 text-primary" aria-hidden="true" />
          <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary font-mono text-[0.6rem]">NK</span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-sm font-semibold">noor.k</p>
            <p className="font-mono text-[0.62rem] text-muted-foreground">aid_Q7m2Lx0b</p>
          </div>
          <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        </div>

        {/* Thread */}
        <div className="flex flex-1 flex-col justify-end gap-1.5 px-3 pb-3">
          <span className="mx-auto mb-auto mt-4 inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[0.62rem] text-muted-foreground">
            <Lock className="h-2.5 w-2.5" aria-hidden="true" /> End-to-end encrypted
          </span>
          {thread.map((m) => (
            <div
              key={m.text}
              className={cn(
                "max-w-[82%] rounded-2xl px-3 py-2 text-[0.8rem] leading-snug",
                m.mine ? "self-end rounded-br-md bg-primary text-primary-foreground" : "self-start rounded-bl-md border border-border bg-card",
              )}
            >
              {m.text}
              {m.stealth && (
                <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[0.6rem] text-muted-foreground">
                  <Timer className="h-2.5 w-2.5" aria-hidden="true" />
                  <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full w-2/3 origin-left animate-[stealth_60s_linear_infinite] bg-foreground" />
                  </span>
                  {m.stealth}
                </span>
              )}
            </div>
          ))}
          <span className="flex w-fit gap-1 rounded-full border border-border bg-card px-2.5 py-2">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-1 w-1 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 150}ms` }} />
            ))}
          </span>
        </div>

        {/* Composer */}
        <div className="flex items-center gap-2 border-t border-border px-3 pb-6 pt-2.5">
          <Paperclip className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span className="flex-1 rounded-full border border-border bg-card px-3 py-1.5 text-[0.75rem] text-muted-foreground">Message…</span>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground">
            <SendHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}
