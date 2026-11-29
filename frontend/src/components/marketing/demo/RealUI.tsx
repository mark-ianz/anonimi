"use client";

/*
 * Marketing mockups built from the real app, so the public site shows what the product actually looks like.
 *
 * Where a real component is pure (no stores, sockets or network) it is used directly: UserAvatar,
 * TypingIndicator, TemporaryAccountBadge, the shadcn Select. Where it isn't (MessageBubble, ChatView,
 * MessageInput, ConversationItem), the markup below copies its classes and copy exactly. Source of truth:
 *
 *   MockChatHeader       ← components/chat/ChatView.tsx (header)
 *   MockMessage          ← components/chat/MessageBubble.tsx (row, bubble, stealth states)
 *   MockReadReceipt      ← components/chat/ReadReceipt.tsx (private chats)
 *   MockComposer         ← components/chat/MessageInput.tsx
 *   MockListHeader       ← components/conversations/ConversationSearch.tsx
 *   MockRequestsBanner   ← components/conversations/ConversationList.tsx
 *   MockConversationRow  ← components/conversations/ConversationItem.tsx
 *   MockAppBar           ← app/(main)/layout.tsx (top bar, phone width)
 *   MockProfileCard      ← app/(main)/layout.tsx (sidebar profile card)
 *   MockFileAttachment   ← components/chat/MediaPreview.tsx (generic file)
 *   MockTempChip         ← app/(main)/layout.tsx (temporary account chip)
 *
 * If one of those changes, update its mock here and every marketing page follows.
 */

import { ArrowLeft, Bell, ChevronDown, Edit, Eye, EyeOff, File, Inbox, Menu, MoreVertical, Paperclip, Phone, Search, Send, Video } from "lucide-react";
import UserAvatar from "@/components/shared/UserAvatar";
import TemporaryAccountBadge from "@/components/shared/TemporaryAccountBadge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export { default as TypingIndicator } from "@/components/chat/TypingIndicator";

export type Presence = "online" | "away" | "dnd" | "offline";

const PRESENCE_DOT: Record<Presence, string> = {
  online: "bg-green-500",
  away: "bg-yellow-500",
  dnd: "bg-red-500",
  offline: "bg-muted-foreground/40",
};

/* ---------------------------------------------------------------- header */

export function MockChatHeader({
  name,
  status,
  presence = "online",
  group = false,
  temporary = false,
  showBack = false,
}: {
  name: string;
  /** Private chats: "Online", "Last seen 2h ago", or "typing…" in the demos. Groups have no status line. */
  status?: string;
  presence?: Presence;
  group?: boolean;
  temporary?: boolean;
  /** The back arrow the real header shows below md. */
  showBack?: boolean;
}) {
  return (
    <header className="relative z-10 flex h-14 shrink-0 items-center gap-3 border-b border-border/50 px-4">
      {showBack && (
        <span className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground" aria-hidden="true">
          <ArrowLeft className="h-5 w-5" />
        </span>
      )}
      <div className="relative shrink-0">
        <UserAvatar name={name} alt={name} className="h-9 w-9" textClassName="text-sm" />
        {!group && (
          <span className={cn("absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background", PRESENCE_DOT[presence])} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-medium leading-tight">{name}</p>
          {temporary && <TemporaryAccountBadge />}
        </div>
        {!group && status && <p className="text-xs leading-tight text-muted-foreground">{status}</p>}
      </div>
      <div className="flex items-center gap-1" aria-hidden="true">
        {[Phone, Video, MoreVertical].map((Icon, i) => (
          <span key={i} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground">
            <Icon className="h-4 w-4" />
          </span>
        ))}
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- messages */

export type BubblePosition = "single" | "first" | "middle" | "last";

const SHAPE: Record<"mine" | "theirs", Record<BubblePosition, string>> = {
  mine: {
    single: "rounded-2xl",
    first: "rounded-2xl rounded-br-sm",
    middle: "rounded-2xl rounded-tr-[4px] rounded-br-[4px]",
    last: "rounded-2xl rounded-tr-sm",
  },
  theirs: {
    single: "rounded-2xl",
    first: "rounded-2xl rounded-bl-sm",
    middle: "rounded-2xl rounded-tl-[4px] rounded-bl-[4px]",
    last: "rounded-2xl rounded-tl-sm",
  },
};

/** Stealth countdown exactly as MessageBubble formats it: m:ss, or h:mm:ss over an hour. */
export function formatStealthRemaining(ms: number) {
  const total = Math.max(Math.floor(ms / 1000), 0);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}

export function MockMessage({
  mine = false,
  position = "single",
  senderName,
  showAvatar = false,
  stealth,
  children,
  footer,
  className,
}: {
  mine?: boolean;
  position?: BubblePosition;
  /** Group chats: shown above the first bubble of someone else's run. */
  senderName?: string;
  /** The avatar sits beside the last bubble of someone else's run. */
  showAvatar?: boolean;
  /** Stealth: a live countdown label, or expired (bubble stays, content blanked). */
  stealth?: { remaining: string } | "expired";
  children?: React.ReactNode;
  /** Read receipt line under your last message. */
  footer?: React.ReactNode;
  className?: string;
}) {
  const expired = stealth === "expired";
  return (
    <div className={cn("relative my-1 flex items-end gap-2 px-4 py-0.5", mine && "flex-row-reverse", className)}>
      {!mine && (
        <div className="w-8 shrink-0">{showAvatar && <UserAvatar name={senderName} alt={senderName} className="h-8 w-8" textClassName="text-sm" />}</div>
      )}
      <div className={cn("flex min-w-0 max-w-[78%] flex-col md:max-w-[70%]", mine && "items-end")}>
        {senderName && !mine && <span className="mb-1 ml-1 text-xs text-muted-foreground">{senderName}</span>}
        {stealth && !expired && (
          <div className={cn("mb-1 flex items-center gap-1 text-[11px] font-medium text-amber-700/70 dark:text-amber-200/70", mine ? "self-end" : "self-start")}>
            <EyeOff className="h-3 w-3" aria-hidden="true" />
            {stealth.remaining}
          </div>
        )}
        <div
          className={cn(
            "relative min-w-0 px-3 py-2 text-sm leading-relaxed transition-colors duration-700",
            SHAPE[mine ? "mine" : "theirs"][position],
            stealth
              ? expired
                ? "border border-amber-200/40 bg-amber-50/40 text-foreground dark:border-amber-300/20 dark:bg-amber-400/5"
                : "border border-amber-200/50 bg-amber-50/70 text-foreground dark:border-amber-300/30 dark:bg-amber-400/10"
              : mine
                ? "bg-primary text-primary-foreground"
                : "border border-border/50 bg-card text-foreground",
          )}
        >
          {expired ? (
            <p className="select-none whitespace-pre-wrap break-all text-transparent" aria-label="Expired stealth message">
              {"█".repeat(14)}
            </p>
          ) : (
            <p className="whitespace-pre-wrap break-words">{children}</p>
          )}
        </div>
        {footer && <div className="mt-1">{footer}</div>}
      </div>
    </div>
  );
}

export function MockReadReceipt({ at }: { at?: string }) {
  return <span className="text-[11px] font-medium text-muted-foreground">{at ? `Read at ${at}` : "Sent"}</span>;
}

/* ---------------------------------------------------------------- composer */

export const STEALTH_DURATIONS = ["1m", "5m", "15m", "30m", "1h", "3h", "6h", "12h", "24h"] as const;
export type StealthDuration = (typeof STEALTH_DURATIONS)[number];

export function durationToMs(d: StealthDuration) {
  const n = parseInt(d, 10);
  return d.endsWith("h") ? n * 3_600_000 : n * 60_000;
}

export function MockComposer({
  value = "",
  onChange,
  onSend,
  stealth = false,
  onToggleStealth,
  duration = "1m",
  onDuration,
  inputId,
  label = "Message",
  readOnly = false,
}: {
  value?: string;
  onChange?: (v: string) => void;
  onSend?: () => void;
  stealth?: boolean;
  onToggleStealth?: () => void;
  duration?: StealthDuration;
  onDuration?: (d: StealthDuration) => void;
  inputId?: string;
  label?: string;
  /** Static illustration (hero phone): looks identical, does nothing. */
  readOnly?: boolean;
}) {
  const canSend = value.trim().length > 0;
  return (
    <div className="shrink-0 overflow-hidden border-t border-border/50 bg-background p-2 sm:p-3">
      {stealth && (
        <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Stealth duration</span>
          {readOnly ? (
            <span className="inline-flex h-8 w-[7.5rem] items-center rounded-md border border-input px-3 text-sm text-foreground">{duration}</span>
          ) : (
            <Select value={duration} onValueChange={(v) => onDuration?.(v as StealthDuration)}>
              <SelectTrigger className="h-8 w-[7.5rem] max-w-full cursor-pointer" aria-label="Stealth duration">
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                {STEALTH_DURATIONS.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      )}
      <form
        className="flex min-w-0 items-end gap-1.5 sm:gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (canSend) onSend?.();
        }}
      >
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-muted-foreground sm:h-9 sm:w-9",
            stealth && "cursor-not-allowed opacity-60",
          )}
          aria-hidden="true"
        >
          <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
        <button
          type="button"
          onClick={onToggleStealth}
          disabled={readOnly}
          aria-pressed={stealth}
          aria-label="Toggle stealth mode"
          className={cn(
            "mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors sm:h-9 sm:w-9",
            stealth
              ? "bg-amber-100/60 text-amber-700/80 dark:bg-amber-400/10 dark:text-amber-200/80"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
            readOnly && "disabled:cursor-default",
          )}
        >
          {stealth ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        <label htmlFor={inputId} className="sr-only">
          {label}
        </label>
        <textarea
          id={inputId}
          rows={1}
          value={value}
          readOnly={readOnly}
          tabIndex={readOnly ? -1 : undefined}
          onChange={(e) => onChange?.(e.target.value.slice(0, 500))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (canSend) onSend?.();
            }
          }}
          placeholder="Message..."
          className="max-h-30 min-w-0 flex-1 resize-none rounded-xl border-0 bg-muted/50 px-2.5 py-2.5 text-sm leading-relaxed transition-all placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 sm:px-3"
        />
        <button
          type="submit"
          disabled={!canSend || readOnly}
          aria-label="Send"
          className={cn(
            "mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all sm:h-9 sm:w-9",
            canSend ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90" : "bg-muted text-muted-foreground",
          )}
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

/* ---------------------------------------------------------------- conversation list */

export type ConversationTab = "all" | "unread" | "private" | "groups";
const TABS: { id: ConversationTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "private", label: "Private" },
  { id: "groups", label: "Groups" },
];

export function MockListHeader({
  query = "",
  onQuery,
  tab = "all",
  onTab,
  readOnly = false,
}: {
  query?: string;
  onQuery?: (q: string) => void;
  tab?: ConversationTab;
  onTab?: (t: ConversationTab) => void;
  readOnly?: boolean;
}) {
  return (
    <div className="shrink-0 border-b border-border/60 bg-card/45 p-4">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">Workspace</p>
          <p className="mt-1 text-2xl font-semibold leading-tight">Messages</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 bg-background text-foreground" aria-hidden="true">
          <Edit className="h-4 w-4" />
        </span>
      </div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          type="text"
          value={query}
          readOnly={readOnly}
          tabIndex={readOnly ? -1 : undefined}
          onChange={(e) => onQuery?.(e.target.value)}
          placeholder="Search conversations..."
          aria-label="Search conversations"
          className="h-10 w-full rounded-xl border-0 bg-muted/50 pl-10 pr-10 text-sm transition-all placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div className="mt-3 flex gap-1 rounded-xl border border-border/60 bg-background p-1" role="tablist" aria-label="Filter conversations">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            disabled={readOnly}
            onClick={() => onTab?.(t.id)}
            className={cn(
              "h-8 flex-1 rounded-lg text-sm font-medium transition-colors disabled:cursor-default",
              tab === t.id ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MockRequestsBanner({ count, onClick }: { count: number; onClick?: () => void }) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      {...(onClick ? { type: "button" as const, onClick } : {})}
      className="flex w-full shrink-0 items-center justify-between border-b border-amber-500/20 bg-amber-500/10 px-4 py-2.5 transition-colors hover:bg-amber-500/15"
    >
      <span className="flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-400">
        <Inbox className="h-4 w-4" aria-hidden="true" />
        Message Requests
      </span>
      <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-amber-500 px-1.5 text-[10px] font-semibold text-white">{count}</span>
    </Comp>
  );
}

export function MockConversationRow({
  name,
  preview,
  time,
  unread = 0,
  active = false,
  presence,
  group = false,
  temporary = false,
  onClick,
}: {
  name: string;
  preview: string;
  time: string;
  unread?: number;
  active?: boolean;
  presence?: Presence;
  group?: boolean;
  temporary?: boolean;
  onClick?: () => void;
}) {
  const hasUnread = unread > 0;
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      {...(onClick ? { type: "button" as const, onClick, "aria-current": active ? ("true" as const) : undefined } : {})}
      className={cn(
        "relative flex w-full items-center gap-3 border-b border-border/20 px-4 py-3 text-left transition-colors",
        active ? "bg-primary/10" : "hover:bg-muted/50",
      )}
    >
      <div className="relative shrink-0">
        <UserAvatar name={name} alt={name} className="h-12 w-12" />
        {!group && presence && (
          <span className={cn("absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background", PRESENCE_DOT[presence])} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-0.5 flex min-w-0 items-center justify-between">
          <span className={cn("min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-sm", hasUnread ? "font-semibold text-foreground" : "font-medium")}>
            {name}
          </span>
          {temporary && <TemporaryAccountBadge className="ml-2" />}
          <span className={cn("ml-2 shrink-0 text-xs text-muted-foreground", hasUnread && "font-medium text-primary")}>{time}</span>
        </div>
        <div className="flex min-w-0 items-center gap-2 overflow-hidden">
          <span className={cn("min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-xs", hasUnread ? "font-medium text-foreground" : "text-muted-foreground")}>
            {preview}
          </span>
          {hasUnread && (
            <span className="ml-2 flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
              {unread}
            </span>
          )}
        </div>
      </div>
    </Comp>
  );
}

/* ---------------------------------------------------------------- temporary account */

export function MockTempChip({ remaining }: { remaining: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
      <TemporaryAccountBadge className="bg-transparent px-0 py-0 text-[9px]" />
      <span>Expires in {remaining}</span>
    </span>
  );
}

/* ---------------------------------------------------------------- app top bar (phone width) */

export function MockAppBar({ notifications = 0 }: { notifications?: number }) {
  return (
    <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-border/60 bg-background/75 px-4" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground">
          <Menu className="h-4 w-4" />
        </span>
        <span className="relative rounded-lg p-2">
          <Bell className="h-5 w-5 text-muted-foreground" />
          {notifications > 0 && (
            <span className="absolute -right-0.5 -top-0.5 min-w-4 rounded-full bg-destructive px-1 py-0.5 text-center text-[10px] font-semibold leading-none text-destructive-foreground">
              {notifications}
            </span>
          )}
        </span>
      </div>
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground">
        <Search className="h-4 w-4" />
      </span>
    </header>
  );
}

/* ---------------------------------------------------------------- sidebar profile card */

export function MockProfileCard({ username, aid, presence = "online" }: { username: string; aid: string; presence?: Presence }) {
  const label = { online: "Online", away: "Away", dnd: "Do Not Disturb", offline: "Invisible" }[presence];
  return (
    <div className="rounded-xl border border-border/60 bg-background/70 p-3">
      <div className="flex items-center gap-2">
        <UserAvatar name={username} alt={username} className="h-10 w-10" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{username}</p>
          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="truncate">@{aid}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex w-full items-center justify-between gap-2 rounded-full border border-border/60 bg-card/70 px-3 py-1.5">
        <span className="flex items-center gap-2">
          <span className={cn("h-2 w-2 rounded-full", PRESENCE_DOT[presence])} />
          <span className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">{label}</span>
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- file attachment */

export function MockFileAttachment({ name, size }: { name: string; size: string }) {
  return (
    <span className="mb-1 flex items-center gap-2 rounded-lg bg-black/10 p-2">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20">
        <File className="h-4 w-4 text-primary" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium">{name}</span>
        <span className="block text-xs opacity-60">{size}</span>
      </span>
    </span>
  );
}
