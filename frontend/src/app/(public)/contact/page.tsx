import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import ContactForm from "@/components/marketing/ContactForm";
import Glass from "@/components/marketing/Glass";
import { Container, lead, titleXl } from "@/components/marketing/primitives";
import { passerby } from "@/lib/marketing/people";
import { cn } from "@/lib/utils";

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
    <Container className="grid gap-12 pt-32 sm:pt-44 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div className="flex flex-col">
        <h1 className={cn(titleXl, "animate-appear")}>Say hello.</h1>
        <p className={cn(lead, "mt-5 max-w-[38ch] animate-appear [animation-delay:70ms]")}>
          Questions, bugs, press or partnerships. If it’s about your account, include your AID, and never your password.
        </p>
        <dl className="mt-9 space-y-4">
          {details.map((d) => (
            <div key={d.label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4">
              <dt className="text-muted-foreground">{d.label}</dt>
              <dd className="min-w-0 break-words font-medium">
                {d.href ? (
                  <a href={d.href} className="underline underline-offset-4 outline-none transition-colors duration-150 focus-visible:text-pub-blue pointer-fine:hover:text-pub-blue">
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <Glass people={passerby} follow className="mt-12 hidden min-h-72 flex-1 rounded-3xl lg:block" />
      </div>

      <div className="rounded-3xl bg-pub-mist p-6 sm:p-10">
        <ContactForm />
      </div>
    </Container>
  );
}
