"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function MarketingNavbar() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const anchorY = useRef(0);
  const hiddenRef = useRef(false);
  useEffect(() => {
    hiddenRef.current = hidden;
  }, [hidden]);

  // Hide on the way down, return on a small scroll up. Distances are measured from the last point the
  // direction "counted", so a slow scroll still adds up instead of being lost in per-event jitter.
  useEffect(() => {
    const SHOW_AFTER_UP = 120;
    const HIDE_AFTER_DOWN = 240;
    // Only start hiding once the reader is past the hero (or one screen down on pages without one).
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const revealZone = () => (hero ? hero.offsetTop + hero.offsetHeight - 64 : window.innerHeight);
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < revealZone()) {
        setHidden(false);
        anchorY.current = y;
        return;
      }
      const dy = y - anchorY.current;
      if (dy > HIDE_AFTER_DOWN) {
        setHidden(true);
        anchorY.current = y;
      } else if (dy < -SHOW_AFTER_UP) {
        setHidden(false);
        anchorY.current = y;
      } else if ((dy > 0 && hiddenRef.current) || (dy < 0 && !hiddenRef.current)) {
        // Already in the state this direction leads to: keep the anchor with the scroll.
        anchorY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const concealed = hidden && !open;

  return (
    <header
      // Keyboard users tabbing into a hidden bar get it back.
      onFocusCapture={() => setHidden(false)}
      className={cn(
        // Tailwind v4 translate-* sets the `translate` property, so that's what must transition.
        "fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color]",
        scrolled || open ? "border-border bg-background" : "border-transparent bg-background/0",
        // Hide: ease-in-out, starts gently then accelerates away (shorter, nobody waits on it).
        // Show: strong ease-out, moves immediately then settles (it answers the user's scroll).
        concealed
          ? "-translate-y-full duration-[450ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
          : "translate-y-0 duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="anonimi home" className="pressable rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="pressable hidden h-9 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background hover:bg-foreground/90 sm:inline-flex"
          >
            Get your AID
          </Link>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="pressable grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="animate-slide-down border-t border-border bg-background md:hidden">
          <ul className="mx-auto flex max-w-[90rem] flex-col px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block border-b border-border py-4 text-2xl font-semibold tracking-[-0.03em]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-6 grid grid-cols-2 gap-3">
              <Link href="/login" className="pressable inline-flex h-12 items-center justify-center rounded-full border border-border">
                Log in
              </Link>
              <Link
                href="/register"
                className="pressable inline-flex h-12 items-center justify-center rounded-full bg-foreground font-medium text-background"
              >
                Get your AID
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
