import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/marketing/primitives";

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
  badge,
  title,
  description,
  updatedAt,
  highlight,
  quickFacts,
  relatedLink,
  sections,
}: LegalPageLayoutProps) {
  return (
    <article className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <Container>
        <header className="border-b border-border pb-12 sm:pb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
            <span>{badge}</span>
            <span>Updated {updatedAt}</span>
          </div>
          <h1 className="mt-8 max-w-[18ch] text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">{description}</p>
        </header>

        <div className="grid gap-12 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-3">
            <nav aria-label="Contents" className="lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Contents</p>
              <ol className="mt-4 space-y-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex gap-3 rounded-md py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="font-mono text-xs leading-5">{s.number}</span>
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
            <section aria-label={highlight.eyebrow} className="rounded-3xl bg-ink p-7 text-ink-foreground sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.08em] opacity-60">{highlight.eyebrow}</p>
              <p className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{highlight.title}</p>
              <p className="mt-4 max-w-2xl leading-relaxed opacity-70">{highlight.description}</p>
              <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink-foreground/15 bg-ink-foreground/15 sm:grid-cols-3">
                {quickFacts.map((fact) => (
                  <li key={fact} className="bg-ink p-4 text-sm leading-relaxed opacity-90">
                    {fact}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-16 space-y-14">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-border pt-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-muted-foreground">{s.number}</span>
                    <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{s.title}</h2>
                  </div>
                  <div className="mt-5 max-w-[68ch] space-y-4 text-pretty leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-foreground">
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
