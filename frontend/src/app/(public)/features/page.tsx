import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CheckCheck, FileText, ImageIcon, Film } from "lucide-react";
import { Container, CtaLink } from "@/components/marketing/primitives";
import FeatureStack, { type StackFeature } from "@/components/marketing/FeatureStack";
import Redacted from "@/components/marketing/Redacted";
import {
  CipherVisual,
  CountdownVisual,
  ReportVisual,
  RequestVisual,
  RolesVisual,
  StealthVisual,
} from "@/components/marketing/landing/Bento";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "End-to-end encrypted chats, AIDs instead of phone numbers, Stealth messages, groups with roles, message requests and 24-hour temporary sessions.",
  path: "/features",
});

function IdentityVisual() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-soft">
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Phone</dt>
          <dd><Redacted label="not collected">+1 415 555 0132</Redacted></dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Email</dt>
          <dd><Redacted label="private">alex.r@gmail.com</Redacted></dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Username</dt>
          <dd>alexrivera</dd>
        </div>
      </dl>
      <p className="mt-6 border-t border-border pt-5 font-mono text-2xl tracking-tight">aid_a8F3kP29</p>
    </div>
  );
}

function MessagingVisual() {
  return (
    <div className="w-full max-w-xs space-y-1.5 text-sm">
      <div className="w-fit rounded-2xl rounded-bl-md border border-border bg-card px-3.5 py-2">Running 5 late</div>
      <div className="ml-auto w-fit rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-primary-foreground">No rush, grabbing a table</div>
      <div className="flex items-center justify-end gap-1 pr-1 text-[0.7rem] text-muted-foreground">
        <CheckCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> Read 12:04
      </div>
      <div className="flex w-fit gap-1 rounded-full border border-border bg-card px-3 py-2.5">
        {[0, 1, 2].map((d) => (
          <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 150}ms` }} />
        ))}
      </div>
    </div>
  );
}

function MediaVisual() {
  const files = [
    { icon: ImageIcon, name: "floorplan.png", size: "2.4 MB" },
    { icon: Film, name: "walkthrough.mp4", size: "18 MB" },
    { icon: FileText, name: "lease-draft.pdf", size: "310 KB" },
  ];
  return (
    <ul className="w-full max-w-xs space-y-2">
      {files.map((f) => (
        <li key={f.name} className="flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-3 text-sm">
          <f.icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span className="flex-1 truncate">{f.name}</span>
          <span className="font-mono text-xs text-muted-foreground">{f.size}</span>
        </li>
      ))}
    </ul>
  );
}

const features: StackFeature[] = [
  { id: "encryption", name: "Encryption", tone: "ink", title: "Sealed end to end.", line: "A key per conversation. Our servers only ever hold ciphertext.", visual: <CipherVisual /> },
  { id: "identity", name: "Identity", tone: "light", title: "An ID, not a number.", line: "No phone number required. No contact upload. Just an AID.", visual: <IdentityVisual /> },
  { id: "stealth", name: "Stealth", tone: "accent", title: "Messages that expire.", line: "Set a timer. When it runs out, it's gone for both of you.", visual: <StealthVisual /> },
  { id: "messaging", name: "Messaging", tone: "ink", title: "Fast, down to the tick.", line: "Typing, read receipts and reactions, live.", visual: <MessagingVisual /> },
  { id: "requests", name: "Requests", tone: "light", title: "Nobody gets in uninvited.", line: "Strangers send a request. You decide.", visual: <RequestVisual /> },
  { id: "groups", name: "Groups", tone: "ink", title: "Groups with real roles.", line: "Owners, admins, members and join approval.", visual: <RolesVisual /> },
  { id: "media", name: "Media", tone: "light", title: "Send the whole thing.", line: "Photos, video and documents, right in the chat.", visual: <MediaVisual /> },
  { id: "temporary", name: "Temporary", tone: "accent", title: "24 hours, no sign-up.", line: "Try it now. Claim the account if you want to keep it.", visual: <CountdownVisual /> },
  { id: "moderation", name: "Moderation", tone: "ink", title: "Safety without reading.", line: "Moderators act on reports, never on encrypted text.", visual: <ReportVisual /> },
];

export default function FeaturesPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <Container>
        <header className="pb-16 sm:pb-24">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Features</p>
          <h1 className="mt-8 text-[clamp(3.25rem,11vw,11rem)] font-semibold leading-[0.86] tracking-[-0.06em]">
            Nine features.
            <br />
            <span className="text-primary">Zero data.</span>
          </h1>
        </header>

        <FeatureStack features={features} />

        <div className="flex flex-col items-start gap-10 py-24 sm:py-40">
          <p className="text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
            Your move.
          </p>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/register">Get your AID</CtaLink>
            <CtaLink href="/temporary" variant="outline">
              Try it for 24 hours
            </CtaLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
