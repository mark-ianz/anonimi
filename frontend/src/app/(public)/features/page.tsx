import type { Metadata } from "next";
import FeatureStack from "@/components/marketing/FeatureStack";
import { Container, lead, titleXl } from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "End-to-end encrypted message text, AIDs instead of phone numbers, Stealth messages, message requests, groups with join approval, media, and 24-hour temporary sessions.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <div className="pt-32 sm:pt-44">
      <Container>
        <header className="pb-6 sm:pb-10">
          <h1 className={cn(titleXl, "animate-appear")}>Look behind the glass.</h1>
          <p className={cn(lead, "mt-5 max-w-[36ch] animate-appear [animation-delay:70ms]")}>Nine features, each on its real screen.</p>
        </header>
        <FeatureStack />
      </Container>
    </div>
  );
}
