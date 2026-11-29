import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import FaqList from "@/components/marketing/FaqList";
import { Container, CtaLink } from "@/components/marketing/primitives";
import { faqCategories } from "@/lib/marketing/faq";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import Em from "@/components/brand/Em";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about AIDs, end-to-end encryption, temporary accounts, Stealth Mode, media, blocking and reporting on anonimi.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <div className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <JsonLd data={[faqLd(faqCategories), breadcrumbLd("FAQ", "/faq")]} />
      <Container>
        <header className="border-b border-border pb-12 sm:pb-16">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Help</p>
          <h1 className="mt-8 text-[clamp(3rem,10vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
            Questions, <Em className="text-muted-foreground">answered.</Em>
          </h1>
        </header>

        <div className="grid gap-12 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Topics" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:flex-col lg:gap-1">
              {faqCategories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-flex rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground lg:border-0 lg:px-0"
                  >
                    {c.title}
                    <span className="ml-2 font-mono text-xs leading-5 opacity-60">{c.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-16 lg:col-span-8 lg:col-start-5">
            {faqCategories.map((c) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28">
                <h2 id={`${c.id}-title`} className="mb-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                  {c.title}
                </h2>
                <FaqList items={c.items} />
              </section>
            ))}

            <div className="flex flex-col gap-6 rounded-3xl bg-muted p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="text-2xl font-semibold tracking-[-0.03em]">Still stuck?</p>
                <p className="mt-1 text-muted-foreground">A real person reads every message.</p>
              </div>
              <CtaLink href="/contact" variant="ink">
                Contact us
              </CtaLink>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
