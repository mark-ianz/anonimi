"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AppPreview from "@/components/marketing/AppPreview";
import { Container, SectionLabel } from "@/components/marketing/primitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** The desktop app, growing to full size as it scrolls into view. */
export default function DesktopShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const scale = useTransform(scrollYProgress, (v) => (reduce ? 1 : 0.86 + v * 0.14));

  return (
    <section aria-label="anonimi on desktop" className="py-24 sm:py-32">
      <Container>
        <SectionLabel index="00">The app. Click around, it works.</SectionLabel>
        <motion.div ref={ref} style={{ scale }} className="mt-10 origin-top">
          <AppPreview />
        </motion.div>
      </Container>
    </section>
  );
}
