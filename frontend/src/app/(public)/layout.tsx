import MarketingNavbar from "@/components/marketing/MarketingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";


// The marketing site is dark-first by design; the signed-in app keeps the user's theme.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="brand-type dark relative isolate flex min-h-screen flex-col bg-background text-foreground">
      {/* Hairline column guides behind every page: the site's architectural grid. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="mx-auto grid h-full w-full max-w-[90rem] grid-cols-2 px-5 sm:px-8 md:grid-cols-4 lg:px-12">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={i > 1 ? "hidden border-l border-foreground/[0.06] md:block" : "border-l border-foreground/[0.06]"} />
          ))}
        </div>
        <div className="absolute inset-y-0 right-[max(1.25rem,calc((100vw-90rem)/2+3rem))] border-r border-foreground/[0.06]" />
      </div>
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
