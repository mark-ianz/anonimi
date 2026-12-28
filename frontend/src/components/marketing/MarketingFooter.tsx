import Link from "next/link";
import PassersBy from "@/components/marketing/PassersBy";
import { Container, CtaLink, titleXl } from "@/components/marketing/primitives";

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
    <footer className="overflow-hidden pt-16 sm:pt-24">
      <Container className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7 pb-12 sm:pb-16">
        <p className={titleXl}>
          Come in.
          <br />
          Keep your name.
        </p>
        <CtaLink href="/register">Get your AID</CtaLink>
      </Container>
      <PassersBy className="h-[clamp(17rem,48svh,30rem)]" />

      <Container className="grid grid-cols-2 gap-10 py-14 sm:grid-cols-4 sm:py-20">
        {columns.map((col) => (
          <div key={col.title}>
            <p className="font-semibold">{col.title}</p>
            <ul className="mt-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1.5 text-muted-foreground outline-none transition-colors duration-150 focus-visible:text-pub-blue pointer-fine:hover:text-pub-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="text-muted-foreground">
          <p>© {new Date().getFullYear()} anonimi</p>
          <a
            href="https://github.com/mark-ianz/anonimi"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block py-1.5 outline-none transition-colors duration-150 focus-visible:text-pub-blue pointer-fine:hover:text-pub-blue"
          >
            Source on GitHub
          </a>
        </div>
      </Container>
    </footer>
  );
}
