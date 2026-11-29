import { cn } from "@/lib/utils";

/** The real app is laid out for a 375px-wide phone; the frame's screen is 264px, so it's scaled to fit. */
const VIEWPORT_WIDTH = 375;
const SCREEN_WIDTH = 264;
const SCALE = SCREEN_WIDTH / VIEWPORT_WIDTH;

/**
 * The device frame shared by every phone on the site: bezel, island and status bar. Children render
 * inside a true 375px phone viewport, so app UI keeps its real proportions instead of being squeezed.
 */
export default function PhoneShell({
  children,
  className,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  /** Accessible description of what the screen shows. */
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative h-[580px] w-[284px] shrink-0 rounded-[2.75rem] border border-white/10 bg-[oklch(0.1_0.004_265)] p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-background">
        <div className="flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-[0.7rem] font-semibold">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <span className="h-2.5 w-4 rounded-[3px] border border-foreground/70" />
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div
            className="absolute left-0 top-0 flex origin-top-left flex-col"
            style={{ width: VIEWPORT_WIDTH, height: `${100 / SCALE}%`, transform: `scale(${SCALE})` }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
