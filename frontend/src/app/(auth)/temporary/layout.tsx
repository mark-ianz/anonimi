import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Try anonimi for 24 hours",
  description: "Start a temporary anonimi session with no email or password. Claim it to keep your conversations.",
  path: "/temporary",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
