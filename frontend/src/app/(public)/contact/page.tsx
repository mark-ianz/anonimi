import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import ContactForm from "@/components/marketing/ContactForm";
import { Container } from "@/components/marketing/primitives";
import Em from "@/components/brand/Em";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with the anonimi team about support, bugs, press or partnerships.",
  path: "/contact",
});

const details = [
  { label: "Email", value: "anonimi.main@gmail.com", href: "mailto:anonimi.main@gmail.com" },
  { label: "Based in", value: "Metro Manila, PH" },
  { label: "Hours", value: "Mon–Fri, 9am–6pm (UTC+8)" },
];

export default function ContactPage() {
  return (
    <div className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8 [&>*]:min-w-0">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Contact</p>
          <h1 className="mt-8 text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
            Say <Em>hello.</Em>
          </h1>
          <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Questions, bugs, press or partnerships. If it&apos;s about your account, include your AID, and never your
            password.
          </p>

          <dl className="mt-12 border-t border-border">
            {details.map((d) => (
              <div key={d.label} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 border-b border-border py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="font-mono text-xs uppercase leading-6 tracking-[0.08em] text-muted-foreground">{d.label}</dt>
                <dd className="min-w-0 break-words">
                  {d.href ? (
                    <a href={d.href} className="underline underline-offset-4 transition-colors hover:text-primary">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
