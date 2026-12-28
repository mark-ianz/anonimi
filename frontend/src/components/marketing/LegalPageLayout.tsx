import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container, lead, titleXl } from "@/components/marketing/primitives";

interface LegalSection {
  id: string;
  number: string;
  title: string;
  body: ReactNode;
}

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  description: string;
  updatedAt: string;
  highlight: {
    eyebrow: string;
    title: string;
    description: string;
  };
  quickFacts: string[];
  relatedLink: {
    href: string;
    label: string;
  };
  sections: LegalSection[];
}

/** A long-form document: sticky contents on the left, readable measure on the right. */
export default function LegalPageLayout({
  title,
  description,
  updatedAt,
  highlight,
  quickFacts,
  relatedLink,
  sections,
}: LegalPageLayoutProps) {
  return (
    <article className="pt-32 sm:pt-44">
      <Container>
        <header className="pb-4">
          <h1 className={cn(titleXl, "max-w-[18ch] animate-appear")}>
            {title}
          </h1>
          <p className={cn(lead, "mt-6 max-w-2xl")}>{description}</p>
          <p className="mt-4 text-muted-foreground">Updated {updatedAt}</p>
        </header>

        <div className="grid gap-12 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-3">
            <nav aria-label="Contents" className="lg:sticky lg:top-24">
              <p className="font-semibold">Contents</p>
              <ol className="mt-4 space-y-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex gap-3 rounded-md py-1.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
              <Link
                href={relatedLink.href}
                className="mt-8 inline-block text-sm underline underline-offset-4 transition-colors hover:text-primary"
              >
                {relatedLink.label}
              </Link>
            </nav>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <section aria-label={highlight.eyebrow} className="rounded-3xl bg-pub-mist p-7 sm:p-10">
              <p className="font-pub text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-4xl">{highlight.title}</p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed">{highlight.description}</p>
              <ul className="mt-8 grid gap-6 sm:grid-cols-3">
                {quickFacts.map((fact) => (
                  <li key={fact} className="font-medium leading-snug">
                    {fact}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-16 space-y-14">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-border pt-8">
                  <div className="flex items-baseline gap-4">
                    <h2 className="font-pub text-3xl font-semibold tracking-[-0.035em]">{s.title}</h2>
                  </div>
                  <div className="mt-5 max-w-[68ch] space-y-4 text-pretty text-lg leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-foreground">
                    {s.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
