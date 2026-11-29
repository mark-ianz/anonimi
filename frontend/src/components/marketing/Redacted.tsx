import { cn } from "@/lib/utils";

interface RedactedProps {
  /** The text the bar stands in for. It sizes the bar but is never shown or read out. */
  children: string;
  /** What a screen reader hears instead, e.g. "phone number hidden". */
  label: string;
  className?: string;
  /** Wipe the bar in from the left when the element mounts. */
  animate?: boolean;
  /** Keep the text visible under the bar, for a parent that animates the bar in over it. */
  showText?: boolean;
  delayMs?: number;
}

/** An ink redaction bar sized to the text it hides. The single graphic device of the brand. */
export default function Redacted({ children, label, className, animate = false, showText = false, delayMs = 0 }: RedactedProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn("relative inline-block select-none align-baseline", className)}
    >
      <span aria-hidden="true" className={showText ? undefined : "invisible"}>
        {children}
      </span>
      <span
        aria-hidden="true"
        data-redact-bar=""
        style={animate ? { animationDelay: `${delayMs}ms` } : undefined}
        className={cn(
          "absolute inset-x-[-0.12em] top-[0.12em] bottom-[0.08em] rounded-[0.18em] bg-ink",
          animate && "animate-redact",
        )}
      />
    </span>
  );
}
