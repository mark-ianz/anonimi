import type { Viewport } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import AuthAside from "@/components/auth/AuthAside";
import SmoothScroll from "@/components/marketing/SmoothScroll";
import { publicFonts } from "@/lib/marketing/fonts";
import { cn } from "@/lib/utils";

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

// Sign-in pages keep the public site's glass and light colours; the signed-in app keeps the user's theme.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(publicFonts, "brand-type light pub-theme relative flex min-h-screen flex-col bg-background text-foreground")}>
      <SmoothScroll />
      <header className="relative z-10 mx-auto flex h-16 w-full max-w-[90rem] shrink-0 items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="anonimi home" className="pressable rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Logo markClassName="h-7 w-7 [&_.fill-primary]:fill-pub-lime" />
        </Link>
        <Link href="/" className="py-2 font-medium transition-colors hover:text-primary">
          Back to site
        </Link>
      </header>

      <div className="mx-auto grid w-full max-w-[90rem] flex-1 items-center gap-12 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-2">
        <section className="hidden self-stretch lg:col-span-6 lg:block">
          <AuthAside />
        </section>
        <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:col-start-8">{children}</div>
      </div>
    </div>
  );
}
