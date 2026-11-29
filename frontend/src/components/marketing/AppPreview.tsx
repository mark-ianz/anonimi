"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig, motion, useInView, type Variants } from "framer-motion";
import {
  Archive,
  Check,
  Copy,
  HelpCircle,
  MessageCircle,
  Settings,
  UserCircle2,
  Users,
} from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import UserAvatar from "@/components/shared/UserAvatar";
import {
  MockChatHeader,
  MockComposer,
  MockConversationRow,
  MockListHeader,
  MockMessage,
  MockReadReceipt,
  MockRequestsBanner,
  TypingIndicator,
  durationToMs,
  formatStealthRemaining,
  type BubblePosition,
  type ConversationTab,
  type StealthDuration,
} from "@/components/marketing/demo/RealUI";
import { cn } from "@/lib/utils";
import {
  contacts,
  initialConversations,
  nextId,
  type DemoContact,
  type DemoConversation,
  type DemoMessage,
  type NavView,
  type Status,
} from "@/components/marketing/demo/demoData";

/*
 * A working miniature of the signed-in app (app/(main)/layout.tsx, ConversationList, ChatView,
 * MessageBubble): same structure and tokens, demo data, all state local. When those screens
 * change, update this file to match.
 */

const EASE = [0.23, 1, 0.32, 1] as const;

// Scroll entrance, played once: sidebar slides in, rows cascade, the thread lands last.
const sidebarV: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE, delay: 0.05 } },
};
const listV: Variants = { hidden: {}, show: { transition: { delayChildren: 0.18, staggerChildren: 0.05 } } };
const threadV: Variants = { hidden: {}, show: { transition: { delayChildren: 0.38, staggerChildren: 0.07 } } };
const itemV: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};
const fadeV: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: EASE, delay: 0.3 } },
};

const STATUS: Record<Status, { label: string; dot: string }> = {
  online: { label: "Online", dot: "bg-green-500" },
  away: { label: "Away", dot: "bg-yellow-500" },
  dnd: { label: "Do not disturb", dot: "bg-red-500" },
  invisible: { label: "Invisible", dot: "bg-muted-foreground/50" },
};

const NAV: { id: NavView; label: string; icon: typeof MessageCircle }[] = [
  { id: "chats", label: "Chats", icon: MessageCircle },
  { id: "contacts", label: "Contacts", icon: Users },
  { id: "archive", label: "Archive", icon: Archive },
  { id: "profile", label: "Profile", icon: UserCircle2 },
  { id: "settings", label: "Settings", icon: Settings },
];

/** Real UserAvatar (no photo → the app's default silhouette), plus the presence dot the app overlays. */
function Avatar({ initials, className, online }: { initials: string; className?: string; online?: boolean }) {
  return (
    <span aria-hidden="true" className="relative shrink-0">
      <UserAvatar name={initials} alt="" className={className} />
      {online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-green-500" />}
    </span>
  );
}

function preview(c: DemoConversation, now: number) {
  const last = c.messages[c.messages.length - 1];
  if (!last) return "Say hello";
  const who = last.from === "me" ? "You: " : c.kind === "group" ? `${last.from}: ` : "";
  // ConversationItem: a stealth message's preview is always "[Stealth Message]", live or expired.
  if (last.expired || last.expiresAt !== undefined) return `${who}[Stealth Message]`;
  void now;
  return who + last.text;
}

export default function AppPreview({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const [view, setView] = useState<NavView>("chats");
  const [conversations, setConversations] = useState<DemoConversation[]>(initialConversations);
  const [activeId, setActiveId] = useState("design-crit");
  const [mobilePane, setMobilePane] = useState<"list" | "thread">("list");
  const [tab, setTab] = useState<ConversationTab>("all");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [stealth, setStealth] = useState(false);
  const [stealthDuration, setStealthDuration] = useState<StealthDuration>("1m");
  const [typingIn, setTypingIn] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("online");
  const [copied, setCopied] = useState(false);
  const [prefs, setPrefs] = useState({ readReceipts: true, typing: true, requests: true, sounds: false });
  const [now, setNow] = useState(() => Date.now());

  const timers = useRef<number[]>([]);
  const replyIndex = useRef<Record<string, number>>({});
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  // Tick only while some stealth message is still counting down.
  const counting = conversations.some((c) => c.messages.some((m) => m.expiresAt && m.expiresAt > now));
  useEffect(() => {
    if (!counting) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [counting]);

  const active = conversations.find((c) => c.id === activeId) ?? conversations[0];

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [active.messages.length, typingIn, activeId]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conversations
      .filter((c) => !c.archived)
      .filter((c) => (tab === "unread" ? c.unread > 0 : tab === "private" ? c.kind === "dm" : tab === "groups" ? c.kind === "group" : true))
      .filter((c) => !q || c.name.toLowerCase().includes(q))
      .sort((a, b) => b.activity - a.activity);
  }, [conversations, tab, query]);

  const totalUnread = conversations.reduce((n, c) => n + c.unread, 0);

  const open = useCallback((id: string) => {
    setActiveId(id);
    setView("chats");
    setMobilePane("thread");
    setConversations((cs) => cs.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }, []);

  const startChat = (contact: DemoContact) => {
    const existing = conversations.find((c) => c.kind === "dm" && c.name === contact.username);
    if (existing) return open(existing.id);
    const fresh: DemoConversation = {
      id: `dm-${contact.username}`,
      name: contact.username,
      initials: contact.initials,
      aid: contact.aid,
      kind: "dm",
      online: contact.online,
      unread: 0,
      // Sorts above everything currently in the list.
      activity: Math.max(0, ...conversations.map((c) => c.activity)) + 1,
      lastTime: "now",
      messages: [],
      replies: ["hey! 👋", "oh nice, you found me", "what's up?"],
    };
    setConversations((cs) => [fresh, ...cs]);
    open(fresh.id);
  };

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const convId = active.id;
    const mine: DemoMessage = { id: nextId(), from: "me", text, expiresAt: stealth ? Date.now() + durationToMs(stealthDuration) : undefined };
    setConversations((cs) =>
      cs.map((c) => (c.id === convId ? { ...c, messages: [...c.messages, mine], activity: Date.now(), lastTime: "now" } : c)),
    );
    setNow(Date.now());
    setDraft("");

    // A reply arrives, with a typing indicator first if that setting is on.
    const members = active.kind === "group" ? (active.members ?? [active.name]) : [active.name];
    const sender = members[nextId() % members.length];
    if (prefs.typing) timers.current.push(window.setTimeout(() => setTypingIn(convId), 500));
    timers.current.push(
      window.setTimeout(() => {
        setTypingIn((t) => (t === convId ? null : t));
        const i = replyIndex.current[convId] ?? 0;
        replyIndex.current[convId] = i + 1;
        setConversations((cs) =>
          cs.map((c) => {
            if (c.id !== convId) return c;
            const reply: DemoMessage = { id: nextId(), from: sender, text: c.replies[i % c.replies.length] };
            return { ...c, messages: [...c.messages, reply], activity: Date.now(), lastTime: "now" };
          }),
        );
      }, 1700),
    );
  };

  const copyAid = async () => {
    try {
      await navigator.clipboard.writeText("aid_a8F3kP29");
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the confirmation still shows.
    }
    setCopied(true);
    timers.current.push(window.setTimeout(() => setCopied(false), 1600));
  };

  const go = (v: NavView) => {
    setView(v);
    setMobilePane("list");
  };

  /* ---------- panes ---------- */

  const conversationList = (
    <section
      aria-label="Conversations"
      className={cn("flex min-h-0 w-full flex-col border-border md:w-80 md:shrink-0 md:border-r", mobilePane === "thread" && "hidden md:flex")}
    >
      <MockListHeader query={query} onQuery={setQuery} tab={tab} onTab={setTab} />
      {prefs.requests && tab !== "groups" && <MockRequestsBanner count={2} onClick={() => go("contacts")} />}
      <motion.ul variants={listV} className="min-h-0 flex-1 overflow-y-auto">
        {visible.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted-foreground">No conversations here</li>}
        {visible.map((c) => (
          <motion.li key={c.id} variants={itemV}>
            <MockConversationRow
              name={c.name}
              preview={preview(c, now)}
              time={c.lastTime}
              unread={c.unread}
              active={c.id === activeId}
              presence={c.kind === "dm" ? (c.online ? "online" : "offline") : undefined}
              group={c.kind === "group"}
              onClick={() => open(c.id)}
            />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );

  /** Bubble corner shape by position in a run of messages from the same sender (MessageBubble). */
  const positionOf = (i: number): BubblePosition => {
    const from = active.messages[i].from;
    const prevSame = active.messages[i - 1]?.from === from;
    const nextSame = active.messages[i + 1]?.from === from;
    return prevSame && nextSame ? "middle" : nextSame ? "first" : prevSame ? "last" : "single";
  };
  const lastMine = active.messages.map((m) => m.from).lastIndexOf("me");

  const thread = (
    <section
      aria-label={`Chat with ${active.name}`}
      className={cn("relative flex min-h-0 min-w-0 flex-1 flex-col", mobilePane === "list" && "hidden md:flex")}
    >
      <div className="relative">
        <MockChatHeader
          name={active.name}
          group={active.kind === "group"}
          presence={active.online ? "online" : "offline"}
          status={active.online ? "Online" : "Last seen recently"}
        />
        <button
          type="button"
          onClick={() => setMobilePane("list")}
          aria-label="Back to conversations"
          className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-lg md:hidden"
        />
      </div>

      <motion.div ref={threadRef} variants={threadV} aria-live="polite" className="flex min-h-0 flex-1 flex-col overflow-y-auto py-4">
        <div className="mt-auto" />
        {active.messages.length === 0 && (
          <motion.p variants={itemV} className="px-4 pb-6 text-center text-sm text-muted-foreground">
            No messages yet. Say hello to <span className="font-mono">{active.aid}</span>.
          </motion.p>
        )}
        {active.messages.map((m, i) => {
          const mine = m.from === "me";
          const pos = positionOf(i);
          const group = active.kind === "group";
          const stealthState = m.expired || (m.expiresAt !== undefined && m.expiresAt <= now)
            ? ("expired" as const)
            : m.expiresAt !== undefined
              ? { remaining: formatStealthRemaining(m.expiresAt - now) }
              : undefined;
          return (
            <motion.div key={m.id} variants={itemV}>
              <MockMessage
                mine={mine}
                position={pos}
                senderName={group && !mine && (pos === "single" || pos === "first") ? m.from : undefined}
                showAvatar={!mine && (pos === "single" || pos === "last")}
                stealth={stealthState}
                footer={mine && i === lastMine && prefs.readReceipts && active.kind === "dm" ? <MockReadReceipt at={i === active.messages.length - 1 ? undefined : "just now"} /> : undefined}
              >
                {m.text}
              </MockMessage>
            </motion.div>
          );
        })}
        {typingIn === active.id && prefs.typing && (
          <TypingIndicator users={[{ userId: active.id, username: active.kind === "group" ? (active.members?.[0] ?? active.name) : active.name }]} />
        )}
      </motion.div>

      <motion.div variants={fadeV}>
        <MockComposer
          inputId="demo-composer"
          label={`Message ${active.name}`}
          value={draft}
          onChange={setDraft}
          onSend={send}
          stealth={stealth}
          onToggleStealth={() => setStealth((v) => !v)}
          duration={stealthDuration}
          onDuration={setStealthDuration}
        />
      </motion.div>
    </section>
  );

  const pageTitle = (title: string, sub?: string) => (
    <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-5">
      <span className="text-base font-semibold tracking-tight">{title}</span>
      {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
    </div>
  );

  const contactsView = (
    <section aria-label="Contacts" className="flex min-h-0 flex-1 flex-col">
      {pageTitle("Contacts", `${contacts.length} people`)}
      <ul className="grid min-h-0 flex-1 auto-rows-min gap-2 overflow-y-auto p-4 sm:grid-cols-2 xl:grid-cols-3">
        {contacts.map((c) => (
          <li key={c.username} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 animate-fade-in">
            <Avatar initials={c.initials} online={c.online} className="h-10 w-10" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{c.username}</p>
              <p className="truncate font-mono text-[0.68rem] text-muted-foreground">{c.aid}</p>
            </div>
            <button
              type="button"
              onClick={() => startChat(c)}
              className="pressable rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background hover:bg-foreground/85"
            >
              Message
            </button>
          </li>
        ))}
      </ul>
    </section>
  );

  const archived = conversations.filter((c) => c.archived);
  const archiveView = (
    <section aria-label="Archive" className="flex min-h-0 flex-1 flex-col">
      {pageTitle("Archive", `${archived.length} conversation${archived.length === 1 ? "" : "s"}`)}
      <ul className="space-y-1 p-3">
        {archived.map((c) => (
          <li key={c.id} className="flex items-center gap-3 rounded-xl px-3 py-2.5 animate-fade-in hover:bg-muted/60">
            <Avatar initials={c.initials} className="h-10 w-10" />
            <button type="button" onClick={() => open(c.id)} className="min-w-0 flex-1 text-left">
              <span className="block truncate text-sm font-medium">{c.name}</span>
              <span className="block truncate text-xs text-muted-foreground">{preview(c, now)}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setConversations((cs) => cs.map((x) => (x.id === c.id ? { ...x, archived: false, activity: Date.now() } : x)))
              }
              className="pressable rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
            >
              Unarchive
            </button>
          </li>
        ))}
        {archived.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted-foreground">Nothing archived</li>}
      </ul>
    </section>
  );

  const profileView = (
    <section aria-label="Profile" className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      {pageTitle("Profile")}
      <div className="mx-auto w-full max-w-md space-y-4 p-5 animate-fade-in">
        <div className="flex items-center gap-4">
          <Avatar initials="AR" className="h-16 w-16 text-sm" />
          <div>
            <p className="text-lg font-semibold">alexrivera</p>
            <p className="font-mono text-xs text-muted-foreground">aid_a8F3kP29</p>
          </div>
        </div>
        <button
          type="button"
          onClick={copyAid}
          className="pressable flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm hover:bg-muted"
        >
          <span>
            Your AID <span className="ml-2 font-mono text-muted-foreground">aid_a8F3kP29</span>
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-live="polite">
            {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </span>
        </button>
        <fieldset className="rounded-xl border border-border bg-card p-2">
          <legend className="px-2 text-xs text-muted-foreground">Status</legend>
          {(Object.keys(STATUS) as Status[]).map((s) => (
            <label key={s} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-muted">
              <input type="radio" name="demo-status" checked={status === s} onChange={() => setStatus(s)} className="sr-only" />
              <span className={cn("h-2 w-2 rounded-full", STATUS[s].dot)} />
              <span className="flex-1">{STATUS[s].label}</span>
              {status === s && <Check className="h-4 w-4 text-primary" />}
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  );

  const toggle = (key: keyof typeof prefs, label: string, hint: string) => (
    <label key={key} className="flex cursor-pointer items-center gap-4 rounded-xl px-3 py-3 hover:bg-muted/60">
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-xs text-muted-foreground">{hint}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={prefs[key]}
        onChange={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
        className="peer sr-only"
      />
      <span className="relative h-6 w-10 shrink-0 rounded-full bg-muted-foreground/30 transition-colors duration-200 peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
        <span
          className={cn(
            "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-[translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
            prefs[key] && "translate-x-4",
          )}
        />
      </span>
    </label>
  );

  const settingsView = (
    <section aria-label="Settings" className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      {pageTitle("Settings")}
      <div className="mx-auto w-full max-w-md space-y-1 p-3 animate-fade-in">
        {toggle("readReceipts", "Read receipts", "Show “Delivered” on your messages")}
        {toggle("typing", "Typing indicator", "See when someone is replying")}
        {toggle("requests", "Message requests", "Strangers must ask before messaging")}
        {toggle("sounds", "Sounds", "Play a sound for new messages")}
      </div>
    </section>
  );

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        ref={ref}
        role="region"
        aria-label="Interactive demo of the anonimi app. Try switching chats and sending a message."
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className={cn(
          "relative flex h-[34rem] w-full flex-col overflow-hidden rounded-2xl border border-border bg-background text-left text-foreground shadow-elevated sm:h-[38rem] md:flex-row",
          className,
        )}
      >
        {/* Sidebar: icon rail on tablets, full on desktop. */}
        <motion.aside variants={sidebarV} className="hidden shrink-0 flex-col border-r border-border bg-sidebar md:flex md:w-16 lg:w-56">
          <div className="flex h-14 items-center justify-center gap-2 border-b border-border px-4 lg:justify-start">
            <LogoMark className="h-6 w-6" />
            <span className="hidden font-logo text-base lg:inline">anonimi</span>
          </div>
          <div className="hidden p-3 lg:block">
            <div className="rounded-xl border border-border bg-background p-3">
              <div className="flex items-center gap-2.5">
                <Avatar initials="AR" className="h-9 w-9" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">alexrivera</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">@aid_a8F3kP29</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => go("profile")}
                className="mt-3 flex w-full items-center gap-2 rounded-full border border-border px-3 py-1 text-left transition-colors hover:bg-muted"
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", STATUS[status].dot)} />
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted-foreground">{STATUS[status].label}</span>
              </button>
            </div>
          </div>
          <nav aria-label="Demo app" className="flex-1 space-y-0.5 px-2 pt-2 lg:pt-0">
            {NAV.map((item) => {
              const current = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  aria-current={current ? "page" : undefined}
                  title={item.label}
                  className={cn(
                    "relative flex w-full items-center justify-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 lg:justify-start",
                    current ? "bg-sidebar-accent text-foreground" : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                  )}
                >
                  {current && <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-primary" />}
                  <item.icon className="h-[1.1rem] w-[1.1rem] shrink-0" aria-hidden="true" />
                  <span className="hidden lg:inline">{item.label}</span>
                  {item.id === "chats" && totalUnread > 0 && (
                    <span className="absolute right-1.5 top-1 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] font-semibold leading-4 text-primary-foreground lg:static lg:ml-auto lg:min-w-5 lg:py-0.5 lg:leading-none">
                      {totalUnread}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="border-t border-border px-2 py-2">
            <span className="flex items-center justify-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground lg:justify-start">
              <HelpCircle className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
              <span className="hidden lg:inline">Support</span>
            </span>
          </div>
        </motion.aside>

        <div className="flex min-h-0 min-w-0 flex-1">
          {view === "chats" ? (
            <>
              {conversationList}
              {thread}
            </>
          ) : view === "contacts" ? (
            contactsView
          ) : view === "archive" ? (
            archiveView
          ) : view === "profile" ? (
            profileView
          ) : (
            settingsView
          )}
        </div>

        {/* Phone: bottom tabs instead of the sidebar. */}
        <nav aria-label="Demo app" className="flex shrink-0 border-t border-border bg-sidebar md:hidden">
          {NAV.filter((n) => n.id !== "archive").map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              aria-current={view === item.id ? "page" : undefined}
              className={cn(
                "relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[0.65rem]",
                view === item.id ? "text-primary" : "text-muted-foreground",
              )}
            >
              <item.icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
              {item.id === "chats" && totalUnread > 0 && (
                <span className="absolute right-[calc(50%-1.25rem)] top-1 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] font-semibold leading-4 text-primary-foreground">
                  {totalUnread}
                </span>
              )}
            </button>
          ))}
        </nav>
      </motion.div>
    </MotionConfig>
  );
}
