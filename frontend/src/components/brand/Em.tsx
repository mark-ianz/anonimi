import { cn } from "@/lib/utils";

/**
 * Serif-italic emphasis inside a sans headline: the brand's editorial accent.
 * Use for one or two words per headline, never whole paragraphs. The serif needs looser
 * tracking than the tight sans display type, and a hair more size to match its x-height.
 */
export default function Em({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <em className={cn("font-serif text-[1.08em] font-normal italic tracking-[-0.02em]", className)}>{children}</em>
  );
}
