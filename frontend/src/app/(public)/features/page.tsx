import type { Metadata } from "next";
import Em from "@/components/brand/Em";
import FeatureStack from "@/components/marketing/FeatureStack";
import { Container, CtaLink } from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "End-to-end encrypted message text, AIDs instead of phone numbers, Stealth messages, message requests, groups with join approval, media, and 24-hour temporary sessions.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <Container>
        <header className="flex flex-wrap items-end justify-between gap-8 pb-12 sm:pb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Features</p>
            <h1 className="mt-8 text-[clamp(3.25rem,11vw,11rem)] font-semibold leading-[0.86] tracking-[-0.06em]">
              Nine features.
              <br />
              <Em className="text-primary">Zero data.</Em>
            </h1>
          </div>
          <p className="max-w-xs font-mono text-xs uppercase leading-relaxed tracking-[0.08em] text-muted-foreground">
            Every screen below is the real app. Scroll through all nine.
          </p>
        </header>
      </Container>

      <Container>
        <FeatureStack />
      </Container>

      <Container>
        <div className="flex flex-col items-start gap-10 py-24 sm:py-40">
          <p className="text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
            Your <Em>move.</Em>
          </p>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/register">Get your AID</CtaLink>
            <CtaLink href="/temporary" variant="outline">
              Try it for 24 hours
            </CtaLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
