import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Container, CtaLink, SectionLabel } from "@/components/marketing/primitives";
import Redacted from "@/components/marketing/Redacted";
import { toCiphertext } from "@/lib/marketing/cipher";
import Em from "@/components/brand/Em";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Why anonimi exists: a messenger built to know as little about you as possible, and the principles behind it.",
  path: "/about",
});

type Known = { field: string; value: React.ReactNode };

/** The honest answer to "what do you know about me?", shown rather than told. */
const known: Known[] = [
  { field: "Name", value: <span className="text-muted-foreground">Never required</span> },
  { field: "Phone", value: <span className="text-muted-foreground">Never required</span> },
  { field: "Email", value: <Redacted label="private, never shown to anyone">alex.rivera@gmail.com</Redacted> },
  { field: "Contacts", value: <span className="text-muted-foreground">Never uploaded</span> },
  {
    field: "Messages",
    value: <span className="break-all font-mono text-sm text-muted-foreground">{toCiphertext("see you at the north entrance")}</span>,
  },
  { field: "You", value: <span className="font-mono text-primary">aid_a8F3kP29</span> },
];

const principles = [
  { title: "Private before social", line: "An identity before a contact list." },
  { title: "Explainable security", line: "Only the people in a chat can read it." },
  { title: "Forgiving by design", line: "Mistakes have a way back." },
  { title: "Moderation, not surveillance", line: "Reports are reviewed. Message text stays sealed." },
];

const avoid = ["Phone-number sign-up", "Footnote security", "Admin message access", "Ads and data sales"];

export default function AboutPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <Container>
        <header className="grid gap-12 pb-20 sm:pb-28 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">About</p>
            <h1 className="mt-8 text-[clamp(3.25rem,9vw,9rem)] font-semibold leading-[0.86] tracking-[-0.06em]">
              We know
              <br />
              <Em className="text-primary">nothing.</Em>
            </h1>
          </div>

          <section aria-label="What anonimi knows about you" className="light rounded-[2rem] bg-background p-6 text-foreground sm:p-8 lg:col-span-5">
            <p className="flex justify-between font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
              <span>Our file on you</span>
              <span>Complete</span>
            </p>
            <dl className="mt-5">
              {known.map((k) => (
                <div key={k.field} className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-3 border-t border-border py-3.5 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">{k.field}</dt>
                  <dd className="min-w-0 overflow-hidden text-base sm:text-lg">{k.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </header>

        <section aria-labelledby="principles-heading" className="pb-20 sm:pb-28">
          <SectionLabel index="01">
            <span id="principles-heading">Principles</span>
          </SectionLabel>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <li key={p.title} className="flex min-h-72 flex-col justify-between rounded-[2rem] border border-border bg-card p-7">
                <span className="font-mono text-[clamp(3rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.06em] text-muted-foreground/40">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="avoid-heading" className="mb-24 rounded-[2rem] bg-primary p-8 text-primary-foreground sm:mb-32 sm:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 id="avoid-heading" className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] lg:col-span-5">
              Things we&apos;ll <Em>never</Em> build.
            </h2>
            <ul className="lg:col-span-6 lg:col-start-7">
              {avoid.map((a) => (
                <li
                  key={a}
                  className="border-b border-primary-foreground/25 py-3 text-[clamp(1.5rem,3vw,2.5rem)] font-medium tracking-[-0.03em] line-through decoration-2"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <CtaLink href="/register" variant="ink" className="mt-12">
            Get your AID
          </CtaLink>
        </section>
      </Container>
    </div>
  );
}
