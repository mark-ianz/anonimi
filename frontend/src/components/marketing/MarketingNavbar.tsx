"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { holdScroll } from "@/components/marketing/SmoothScroll";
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
  const [hidden, setHidden] = useState(false);
  const anchorY = useRef(0);
  const hiddenRef = useRef(false);
  useEffect(() => {
    hiddenRef.current = hidden;
  }, [hidden]);

  // The page behind the phone menu stays where it is.
  useEffect(() => {
    if (!open) return;
    holdScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      holdScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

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
        "fixed inset-x-0 top-0 z-50 bg-background transition-[translate]",
        // Hide: ease-in-out, starts gently then accelerates away (shorter, nobody waits on it).
        // Show: strong ease-out, moves immediately then settles (it answers the user's scroll).
        concealed
          ? "-translate-y-full duration-300 ease-in-out-strong"
          : "translate-y-0 duration-[400ms] ease-out-strong",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-10">
          <Link href="/" aria-label="anonimi home" className="pressable rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Logo markClassName="h-7 w-7 [&_.fill-primary]:fill-pub-lime" />
          </Link>
          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="py-2 text-muted-foreground outline-none transition-colors duration-150 focus-visible:text-pub-blue aria-[current=page]:text-foreground pointer-fine:hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/login" className="hidden py-2 font-medium outline-none transition-colors duration-150 focus-visible:text-pub-blue sm:inline-flex pointer-fine:hover:text-pub-blue">
            Log in
          </Link>
          <Link
            href="/register"
            className="pressable hidden h-10 items-center rounded-full bg-foreground px-5 font-semibold text-background outline-none focus-visible:ring-2 focus-visible:ring-pub-blue focus-visible:ring-offset-2 sm:inline-flex pointer-fine:hover:bg-pub-blue"
          >
            Get your AID
          </Link>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="pressable relative -mr-2 grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            <Menu className={cn("col-start-1 row-start-1 size-6 transition-[opacity,scale] duration-200 ease-out-strong", open && "scale-90 opacity-0")} />
            <X className={cn("col-start-1 row-start-1 size-6 transition-[opacity,scale] duration-200 ease-out-strong", !open && "scale-90 opacity-0")} />
          </button>
        </div>
      </nav>

      {/* Always there, so it can leave as smoothly as it came. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-background transition-[clip-path,visibility] ease-out-strong md:hidden",
          open ? "visible duration-[400ms] [clip-path:inset(0_0_0_0)]" : "invisible duration-200 [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <ul className="flex min-h-full flex-col px-5 pb-8 pt-4 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className="block py-3 font-pub text-4xl font-semibold tracking-[-0.035em] aria-[current=page]:text-pub-blue">
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-auto grid grid-cols-2 gap-3 pt-10">
            <Link href="/login" className="pressable inline-flex h-14 items-center justify-center rounded-full border border-foreground/25 font-semibold">
              Log in
            </Link>
            <Link href="/register" className="pressable inline-flex h-14 items-center justify-center rounded-full bg-foreground font-semibold text-background">
              Get your AID
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
