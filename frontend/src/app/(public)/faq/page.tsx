import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import FaqList from "@/components/marketing/FaqList";
import { Container, CtaLink, titleXl } from "@/components/marketing/primitives";
import { faqCategories } from "@/lib/marketing/faq";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about AIDs, end-to-end encryption, temporary accounts, Stealth Mode, media, blocking and reporting on anonimi.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <div className="pt-32 sm:pt-44">
      <JsonLd data={[faqLd(faqCategories), breadcrumbLd("FAQ", "/faq")]} />
      <Container>
        <header className="pb-4">
          <h1 className={cn(titleXl, "animate-appear")}>Ask us anything.</h1>
        </header>

        <div className="grid gap-12 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Topics" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-x-5 lg:sticky lg:top-24 lg:flex-col lg:items-start lg:gap-1">
              {faqCategories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-block py-1.5 text-lg text-muted-foreground outline-none transition-colors duration-150 focus-visible:text-pub-blue pointer-fine:hover:text-foreground"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-20 lg:col-span-8 lg:col-start-5">
            {faqCategories.map((c) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28">
                <h2 id={`${c.id}-title`} className="mb-4 font-pub text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                  {c.title}
                </h2>
                <FaqList items={c.items} />
              </section>
            ))}

            <div className="flex flex-col gap-6 rounded-3xl bg-pub-mist p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="font-pub text-3xl font-semibold tracking-[-0.035em]">Still stuck?</p>
                <p className="mt-1 text-lg">A real person reads every message.</p>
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
