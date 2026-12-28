import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import GlassFile from "@/components/marketing/GlassFile";
import StruckList from "@/components/marketing/StruckList";
import { Container, lead, titleLg, titleXl } from "@/components/marketing/primitives";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Why anonimi exists: a messenger built to know as little about you as possible, and the principles behind it.",
  path: "/about",
});

const principles: { title: string; line: string }[] = [
  { title: "Private before social", line: "An identity before a contact list." },
  { title: "Security you can explain", line: "Only the people in a chat can read it." },
  { title: "Forgiving by design", line: "Mistakes have a way back." },
  { title: "Moderation, not surveillance", line: "Reports are reviewed. Message text stays sealed." },
];

const avoid = ["Phone-number sign-up", "Footnote security", "Admin message access", "Ads and data sales"];

export default function AboutPage() {
  return (
    <div className="pt-32 sm:pt-44">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16">
        <header>
          <h1 className={cn(titleXl, "animate-appear")}>We’d rather not know.</h1>
          <p className={cn(lead, "mt-5 max-w-[32ch] animate-appear [animation-delay:70ms]")}>This is our file on you. Slide the glass off.</p>
        </header>
        <section aria-label="What anonimi knows about you">
          <GlassFile />
        </section>
      </Container>

      <Container className="grid gap-10 py-28 sm:py-44 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <h2 className={cn(titleLg, "self-start lg:sticky lg:top-28")}>What we stick to.</h2>
        <ul className="space-y-12 sm:space-y-16">
          {principles.map((p) => (
            <li key={p.title}>
              <h3 className="font-pub text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">{p.title}</h3>
              <p className={cn(lead, "mt-2")}>{p.line}</p>
            </li>
          ))}
        </ul>
      </Container>

      <section aria-labelledby="avoid-heading" className="bg-pub-mist py-24 sm:py-36">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <h2 id="avoid-heading" className="max-w-[16ch] text-pretty text-2xl font-medium leading-snug tracking-[-0.02em]">
            Things you won’t find here.
          </h2>
          <StruckList items={avoid} />
        </Container>
      </section>
    </div>
  );
}
