import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Create your account",
  description: "Create a free anonimi account with just an email and get your AID. No phone number required.",
  path: "/register",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
