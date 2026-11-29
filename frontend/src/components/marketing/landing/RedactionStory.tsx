"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Container, SectionLabel } from "@/components/marketing/primitives";
import { cn } from "@/lib/utils";
import Em from "@/components/brand/Em";

interface Field {
  label: string;
  value: string;
}

/** What a typical messenger asks for. Each one gets crossed out as the reader scrolls. */
const fields: Field[] = [
  { label: "Name", value: "Alex Rivera" },
  { label: "Phone", value: "+1 (415) 555-0132" },
  { label: "Email", value: "alex.rivera@gmail.com" },
  { label: "Contacts", value: "312 synced" },
  { label: "Location", value: "San Francisco, CA" },
];

/** Scroll window (0–1 of the section) in which field i is redacted. */
function windowFor(i: number): [number, number] {
  const start = 0.08 + i * 0.12;
  return [start, start + 0.09];
}

function FieldRow({ field, index, progress }: { field: Field; index: number; progress: MotionValue<number> }) {
  const [start, end] = windowFor(index);
  const clipPath = useTransform(progress, [start, end], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const labelOpacity = useTransform(progress, [start, end], [1, 0.45]);

  return (
    <div className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-3 border-b border-border py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4 sm:py-5">
      <motion.span style={{ opacity: labelOpacity }} className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
        {field.label}
      </motion.span>
      <span className="relative w-fit min-w-0 max-w-full break-words text-base font-medium sm:text-2xl">
        <span>{field.value}</span>
        <motion.span
          aria-hidden="true"
          style={{ clipPath }}
          className="absolute inset-x-[-0.15em] top-[0.12em] bottom-[0.06em] rounded-[0.2em] bg-ink"
        />
      </span>
    </div>
  );
}

export default function RedactionStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Reduced motion: show the end state (everything redacted) rather than scrubbing.
  // Derived (not raw) progress: Motion 12 would otherwise hand raw scroll progress to the native
  // ScrollTimeline, which doesn't drive these clip-path strings, and the bars never move.
  const scrubbed = useTransform(scrollYProgress, (v) => v);
  const finished = useMotionValue(1);
  const progress = reduce ? finished : scrubbed;
  const aidOpacity = useTransform(progress, [0.66, 0.76], [0.25, 1]);
  const aidY = useTransform(progress, [0.66, 0.76], ["translateY(6px)", "translateY(0px)"]);
  const answerOpacity = useTransform(progress, [0.66, 0.76], [0.12, 1]);

  return (
    <section ref={ref} aria-labelledby="redaction-heading" className="relative h-[260vh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        {/* Keyed so motion values re-bind when the reduced-motion preference resolves after hydration. */}
        <Container key={reduce ? "reduced" : "scrub"} className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-8 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <SectionLabel index="01">Identity</SectionLabel>
            <h2 id="redaction-heading" className="mt-6 text-[clamp(2.25rem,5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              <span className="block">Other apps start with who you are.</span>
              <motion.span style={{ opacity: answerOpacity }} className="mt-2 block text-muted-foreground">
                We start with <Em className="text-foreground">nothing.</Em>
              </motion.span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-8">
              <div className="flex items-center justify-between pb-2">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Profile</span>
                <span className="font-mono text-xs text-muted-foreground">What others see</span>
              </div>
              {fields.map((field, i) => (
                <FieldRow key={field.label} field={field} index={i} progress={progress} />
              ))}
              <motion.div
                style={{ opacity: aidOpacity, transform: aidY }}
                className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-3 pt-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-primary">AID</span>
                <span className={cn("min-w-0 break-all font-mono text-xl font-medium tracking-tight text-foreground sm:text-4xl")}>
                  aid_a8F3kP29
                </span>
              </motion.div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
