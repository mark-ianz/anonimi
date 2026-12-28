import type { Viewport } from "next";
import MarketingNavbar from "@/components/marketing/MarketingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import SmoothScroll from "@/components/marketing/SmoothScroll";
import { publicFonts } from "@/lib/marketing/fonts";
import { cn } from "@/lib/utils";

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

// The public site is always light; the signed-in app keeps the user's theme.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(publicFonts, "brand-type light pub-theme relative isolate flex min-h-screen flex-col bg-background text-foreground")}>
      <SmoothScroll />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <MarketingNavbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
