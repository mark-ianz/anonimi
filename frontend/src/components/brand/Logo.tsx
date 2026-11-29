import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

/**
 * The anonimi mark: an ink tile holding one redaction bar and a short visible stub,
 * the way a redacted line reads: hidden detail, visible ID.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("h-6 w-6 shrink-0", className)}
    >
      <rect width="24" height="24" rx="6" className="fill-ink" />
      <rect x="5" y="9.25" width="9" height="5.5" rx="1" className="fill-ink-foreground" />
      <rect x="16" y="9.25" width="3" height="5.5" rx="1" className="fill-primary" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  markClassName?: string;
}

export function Logo({ className, markClassName }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className={markClassName} />
      <span className="font-logo text-[1.05rem] text-foreground">anonimi</span>
    </span>
  );
}
