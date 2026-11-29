import Link from "next/link";
import { Container, CtaLink } from "@/components/marketing/primitives";
import KineticWordmark from "@/components/marketing/KineticWordmark";
import Em from "@/components/brand/Em";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/register", label: "Create account" },
      { href: "/temporary", label: "Temporary access" },
      { href: "/login", label: "Log in" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function MarketingFooter() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <Container>
        <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="max-w-[16ch] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1] tracking-[-0.045em]">
              Get an ID that tells <Em className="text-primary">no one</Em> anything.
            </p>
            <CtaLink href="/register" className="mt-8">
              Get your AID
            </CtaLink>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-foreground/80 transition-colors hover:text-foreground">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 font-mono text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} anonimi</span>
          <a
            href="https://github.com/mark-ianz/anonimi"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Source on GitHub ↗
          </a>
        </div>
      </Container>

      {/* Oversized wordmark on the page's bottom edge; letters react to the cursor. */}
      <KineticWordmark />
    </footer>
  );
}
