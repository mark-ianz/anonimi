import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import AuthAside from "@/components/auth/AuthAside";

// Sign-in pages continue the public site's dark identity; the signed-in app keeps the user's theme.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="brand-type dark relative flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto flex h-16 w-full max-w-[90rem] shrink-0 items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="anonimi home" className="pressable rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Logo />
        </Link>
        <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Back to site
        </Link>
      </header>

      <div className="mx-auto grid w-full max-w-[90rem] flex-1 items-center gap-12 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <section aria-hidden="false" className="hidden lg:col-span-6 lg:block">
          <AuthAside />
        </section>
        <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:col-start-8">{children}</div>
      </div>
    </div>
  );
}
