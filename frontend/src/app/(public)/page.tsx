import type { Metadata } from "next";
import Hero from "@/components/marketing/landing/Hero";
import { JsonLd, appLd, organizationLd, websiteLd } from "@/components/seo/JsonLd";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/metadata";
import DesktopShowcase from "@/components/marketing/landing/DesktopShowcase";
import GlassStory from "@/components/marketing/landing/GlassStory";
import HardQuestions from "@/components/marketing/landing/HardQuestions";
import Playground from "@/components/marketing/landing/Playground";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function LandingPage() {
  return (
    <>
      <JsonLd data={[organizationLd, websiteLd, appLd]} />
      <Hero />
      <GlassStory />
      <DesktopShowcase />
      <HardQuestions />
      <Playground />
    </>
  );
}
