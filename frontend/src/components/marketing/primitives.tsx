import Link from "next/link";
import { cn } from "@/lib/utils";

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "ink" | "outline";
  className?: string;
}

/** The site's call-to-action link. Ink for the single main action, outline for the rest. */
export function CtaLink({ href, children, variant = "ink", className }: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "pressable inline-flex h-13 items-center justify-center whitespace-nowrap rounded-full px-6 text-base font-semibold outline-none focus-visible:ring-3 focus-visible:ring-pub-blue focus-visible:ring-offset-3 sm:text-lg",
        variant === "ink" && "bg-pub-ink text-white pointer-fine:hover:bg-pub-blue",
        variant === "outline" && "border border-pub-ink/25 bg-white text-pub-ink pointer-fine:hover:border-pub-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}

/** Page-level width + gutters. Everything on the marketing site sits on this one grid. */
export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

/** The headline style (globals.css) and its two sizes: one title per page, and section titles. */
export const titleXl = "pub-headline text-[clamp(2.75rem,5.6vw,5.25rem)]";
export const titleLg = "pub-headline text-[clamp(2.125rem,3.9vw,3.75rem)]";
export const lead = "text-pretty text-lg leading-snug text-muted-foreground sm:text-xl";
