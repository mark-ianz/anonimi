"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import PhonePreview from "@/components/marketing/PhonePreview";
import { Container, CtaLink } from "@/components/marketing/primitives";

gsap.registerPlugin(useGSAP, SplitText);

/* Things people actually send each other. On the wall they're redacted; the lens decrypts them. */
const SECRETS = [
  "door code is 4471",
  "my number is +63 917 555 0199",
  "meet at the north entrance, 7pm",
  "sending the contract tonight",
  "wifi: otter-lantern-42",
  "i got the job!!",
  "don't tell anyone yet",
  "flight lands 06:40",
  "call me on +1 415 555 0132",
  "alex.rivera@gmail.com",
  "test results came back fine",
  "moving out on the 14th",
  "the key is under the mat",
  "pin is 0912, change it after",
  "she said yes",
  "18 Calle Real, 3F",
];

const ROWS = 36;

/** Each row strings secrets together, offset per row so the wall never lines up into columns. */
const rows = Array.from({ length: ROWS }, (_, r) => {
  const parts = Array.from({ length: 12 }, (_, k) => SECRETS[(r * 5 + k * 3) % SECRETS.length]);
  const words = parts.join(" · ").split(" ");
  return { words, text: words.join(" ") + " ", shift: -((r * 97) % 260) };
});

/**
 * The wall, in one of two inks. Redacted: one bar per word. Plain: each row as a single text node
 * (same characters, same widths), which keeps the readable copy cheap.
 */
function Wall({ mode }: { mode: "redacted" | "plain" }) {
  return (
    <div className="absolute inset-0 overflow-hidden py-6 font-mono text-[13px] leading-[2.6] sm:text-[15px]">
      {rows.map((row, i) => (
        <div key={i} className="whitespace-nowrap" style={{ transform: `translateX(${row.shift}px)` }}>
          {mode === "plain" ? (
            <span className="text-foreground/85">{row.text}</span>
          ) : (
            row.words.map((w, j) =>
              w === "·" ? (
                <span key={j} className="opacity-0">
                  {w}{" "}
                </span>
              ) : (
                <span key={j}>
                  <span className="rounded-[3px] bg-foreground/[0.06] text-transparent">{w}</span>{" "}
                </span>
              ),
            )
          )}
        </div>
      ))}
    </div>
  );
}

const LENS_RADIUS = 90;
/** PhonePreview's outer height in px (580 + border). Used to fit it to short screens. */
const PHONE_HEIGHT = 600;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const lensEl = q("[data-lens]")[0] as HTMLElement;
      const lensInner = q("[data-lens-inner]")[0] as HTMLElement;
      const ring = q("[data-ring]")[0] as HTMLElement;
      const phone = q("[data-phone]")[0] as HTMLElement;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      // The lens is a magnifier: a small round window moved by transform, holding a full-size copy of the
      // readable wall moved the opposite way. Transforms only, so the text is painted once and never again
      // (a per-frame clip-path on a full-screen text layer repainted thousands of spans every frame).
      const lens = { x: el.clientWidth * 0.7, y: el.clientHeight * 0.42, r: reduce ? LENS_RADIUS : 0 };
      const render = () => {
        const ox = lens.x - LENS_RADIUS;
        const oy = lens.y - LENS_RADIUS;
        const t = `translate3d(${ox}px, ${oy}px, 0) scale(${lens.r / LENS_RADIUS})`;
        lensEl.style.transform = t;
        ring.style.transform = t;
        lensInner.style.transform = `translate3d(${-ox}px, ${-oy}px, 0)`;
      };
      const sizeLensWall = () => {
        lensInner.style.width = `${el.clientWidth}px`;
        lensInner.style.height = `${el.clientHeight}px`;
      };
      sizeLensWall();
      render();

      // Fit the phone to the screen's height on desktop. `zoom` (not scale) so the layout shrinks too.
      const fitBox = q("[data-phone-fit]")[0] as HTMLElement;
      const fitPhone = () => {
        const desktop = window.matchMedia("(min-width: 1024px)").matches;
        const room = window.innerHeight - 170; // nav + breathing room
        fitBox.style.zoom = desktop ? String(Math.min(1, Math.max(0.62, room / PHONE_HEIGHT))) : "1";
      };
      const onResize = () => {
        fitPhone();
        sizeLensWall();
      };
      fitPhone();
      window.addEventListener("resize", onResize);

      el.dataset.hero = "ready";
      if (reduce) return () => window.removeEventListener("resize", onResize);

      const xTo = gsap.quickTo(lens, "x", { duration: 0.7, ease: "power3", onUpdate: render });
      const yTo = gsap.quickTo(lens, "y", { duration: 0.7, ease: "power3", onUpdate: render });
      const tiltY = gsap.quickTo(phone, "rotationY", { duration: 0.9, ease: "power3" });
      const tiltX = gsap.quickTo(phone, "rotationX", { duration: 0.9, ease: "power3" });

      // Entrance: headline rises out of masks, phone swings up into place, the lens opens last.
      const line = SplitText.create(q("[data-headline] [data-line]"), { type: "words", mask: "words" });
      gsap.set(line.masks, { paddingBottom: "0.14em", marginBottom: "-0.14em" });
      gsap.set(line.words, { yPercent: 110 });
      gsap.set(q("[data-fade]"), { autoAlpha: 0, y: 12 });
      gsap.set(q("[data-wall]"), { autoAlpha: 0 });
      gsap.set(phone, { autoAlpha: 0, y: 160, rotationX: 38, rotationY: -14 });

      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(q("[data-wall]"), { autoAlpha: 1, duration: 1.6, ease: "power1.out" }, 0)
        .to(line.words, { yPercent: 0, duration: 1.2, stagger: 0.08 }, 0.1)
        .to(phone, { autoAlpha: 1, y: 0, rotationX: 8, duration: 1.6 }, 0.35)
        .to(q("[data-fade]"), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.7)
        .to(lens, { r: LENS_RADIUS, duration: 1.1, onUpdate: render }, 0.9);

      // Pointer: the lens follows, the phone leans toward it. Idle (or touch): the lens wanders.
      let lastMove = 0;
      const onMove = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        const nx = (e.clientX - b.left) / b.width - 0.5;
        const ny = (e.clientY - b.top) / b.height - 0.5;
        xTo(e.clientX - b.left);
        yTo(e.clientY - b.top);
        if (finePointer) {
          tiltY(-14 + nx * 16);
          tiltX(8 - ny * 10);
        }
        lastMove = performance.now();
      };
      const wander = (time: number) => {
        if (performance.now() - lastMove < 2500) return;
        xTo(el.clientWidth * (0.5 + Math.cos(time * 0.32) * 0.34));
        yTo(el.clientHeight * (0.5 + Math.sin(time * 0.47) * 0.3));
      };
      el.addEventListener("pointermove", onMove);
      gsap.ticker.add(wander);
      return () => {
        window.removeEventListener("resize", onResize);
        el.removeEventListener("pointermove", onMove);
        gsap.ticker.remove(wander);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero="pending" className="relative isolate min-h-[100svh] overflow-hidden">
      {/* Classified wall: redacted everywhere, readable only under the lens. */}
      <div data-wall data-hero-hide aria-hidden="true" className="absolute inset-0 -z-10 select-none">
        <Wall mode="redacted" />
        <div
          data-lens
          className="pointer-events-none absolute left-0 top-0 overflow-hidden rounded-full bg-background will-change-transform"
          style={{ width: LENS_RADIUS * 2, height: LENS_RADIUS * 2, transform: "scale(0)" }}
        >
          <div data-lens-inner className="absolute left-0 top-0 will-change-transform">
            <Wall mode="plain" />
          </div>
        </div>
        <div
          data-ring
          className="pointer-events-none absolute left-0 top-0 rounded-full border border-foreground/30 will-change-transform"
          style={{ width: LENS_RADIUS * 2, height: LENS_RADIUS * 2, transform: "scale(0)" }}
        >
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            Decrypted for you
          </span>
        </div>
      </div>

      <Container className="relative grid min-h-[100svh] items-end gap-12 pb-14 pt-32 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-10 lg:pt-24">
        <div className="lg:col-span-7">
          <h1
            data-headline
            aria-label="Say anything. Reveal nothing."
            className="text-[clamp(3.25rem,12vw,6rem)] font-semibold leading-[0.88] tracking-[-0.055em] lg:whitespace-nowrap lg:text-[min(7.4vw,15svh)]"
          >
            <span data-line data-hero-hide aria-hidden="true" className="block">
              Say anything.
            </span>
            <span data-line data-hero-hide aria-hidden="true" className="block text-primary">
              Reveal nothing.
            </span>
          </h1>
          <p data-fade data-hero-hide className="mt-8 max-w-sm text-lg text-muted-foreground lg:mt-[min(2rem,3svh)]">
            Private messaging with an ID instead of your phone number.
          </p>
          <div data-fade data-hero-hide className="mt-8 flex flex-wrap gap-3 lg:mt-[min(2rem,3svh)]">
            <CtaLink href="/register">Get your AID</CtaLink>
            <CtaLink href="/temporary" variant="outline">
              Try it for 24 hours
            </CtaLink>
          </div>
        </div>

        <div className="flex justify-center [perspective:1400px] lg:col-span-5 lg:justify-end">
          <div data-phone-fit>
            <div data-phone data-hero-hide className="[transform-style:preserve-3d]" style={{ transform: "rotateX(8deg) rotateY(-14deg)" }}>
              <PhonePreview />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
