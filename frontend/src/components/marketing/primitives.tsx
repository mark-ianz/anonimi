import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Mono section index, e.g. "(02) Identity". The awwwards-style label that replaces pill badges. */
export function SectionLabel({ index, children, className }: { index: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground", className)}>
      <span className="text-foreground">({index})</span>
      <span>{children}</span>
    </p>
  );
}

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ink" | "outline";
  className?: string;
}

/** The site's call-to-action link. Primary for the single main action, outline for the rest. */
export function CtaLink({ href, children, variant = "primary", className }: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "pressable group inline-flex h-12 items-center gap-2 rounded-full pl-5 pr-4 text-[0.95rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90",
        variant === "ink" && "bg-ink text-ink-foreground hover:bg-ink/90",
        variant === "outline" && "border border-border bg-background text-foreground hover:bg-muted",
        className,
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

/** Page-level width + gutters. Everything on the marketing site sits on this one grid. */
export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}
