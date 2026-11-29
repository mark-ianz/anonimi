"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import Em from "@/components/brand/Em";
import PhonePreview from "@/components/marketing/PhonePreview";
import PhoneShell from "@/components/marketing/PhoneShell";
import Redacted from "@/components/marketing/Redacted";
import { ScreenInvited, ScreenTemporary } from "@/components/marketing/landing/FeatureScroller";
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

const ROWS = 9;

/**
 * Each row strings secrets together at headline size. Content is doubled so the slow drift can loop
 * seamlessly (translate 0 → -50%); rows alternate direction and speed so the wall never lines up.
 */
const rows = Array.from({ length: ROWS }, (_, r) => {
  const parts = Array.from({ length: 6 }, (_, k) => SECRETS[(r * 5 + k * 3) % SECRETS.length]);
  const once = parts.join(" · ").split(" ");
  const words = [...once, "·", ...once, "·"];
  return {
    words,
    text: words.join(" ") + " ",
    shift: -((r * 173) % 420),
    duration: 140 + ((r * 37) % 70),
    reverse: r % 2 === 1,
  };
});

/**
 * The wall, in one of two inks. Redacted: one bar per word. Plain: each row as a single text node
 * (same characters, same widths), which keeps the readable copy cheap. Both copies drift with the
 * same CSS animation, so the lens copy stays aligned with the wall behind it.
 */
function Wall({ mode }: { mode: "redacted" | "plain" }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center overflow-hidden text-[clamp(2.75rem,7vw,7.5rem)] font-semibold leading-[1.18] tracking-[-0.045em]">
      {rows.map((row, i) => (
        <div key={i} className="whitespace-nowrap" style={{ transform: `translateX(${row.shift}px)` }}>
          <div
            className="w-max will-change-transform"
            style={{ animation: `${row.reverse ? "wall-right" : "wall-left"} ${row.duration}s linear infinite` }}
          >
            {mode === "plain" ? (
              <span className="text-foreground/90">{row.text}</span>
            ) : (
              row.words.map((w, j) =>
                w === "·" ? (
                  <span key={j} className="text-transparent">
                    {w}{" "}
                  </span>
                ) : (
                  <span key={j}>
                    <span className="inline-block h-[0.66em] overflow-hidden rounded-[0.1em] bg-foreground/[0.05] align-middle leading-none text-transparent">{w}</span>{" "}
                  </span>
                ),
              )
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Desktop lens radius. On narrow screens the lens shrinks with the viewport (see lensRadius). */
const LENS_RADIUS = 120;
const lensRadius = () => Math.round(Math.min(LENS_RADIUS, Math.max(64, window.innerWidth * 0.17)));
/** Height of the fanned phone stack (phone 580px + fan offset). Used to fit it to short screens. */
const FAN_HEIGHT = 640;

/** Words as redaction bars, sized by the real glyphs: the "inverted" twin of the hero copy. */
function RedactedWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <Redacted label="redacted">{w}</Redacted>{" "}
        </span>
      ))}
    </>
  );
}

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
      const copy = q("[data-copy]")[0] as HTMLElement;
      const twin = q("[data-copy-twin]")[0] as HTMLElement;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      // Where the copy block sits inside the section, for the inversion.
      let copyBox = { x: 0, y: 0, w: 0, h: 0 };
      const measureCopy = () => {
        const s = el.getBoundingClientRect();
        const c = copy.getBoundingClientRect();
        copyBox = { x: c.left - s.left, y: c.top - s.top, w: c.width, h: c.height };
      };

      // The lens is a magnifier: a small round window moved by transform, holding a full-size copy of the
      // readable wall moved the opposite way, so the wall's text is painted once and never again.
      // Over the headline it inverts: the headline is cut out of the circle and its redacted twin shows
      // inside it, so the hidden wall reads while the public copy goes dark.
      let R = lensRadius();
      const lens = { x: el.clientWidth * 0.7, y: el.clientHeight * 0.42, r: reduce ? R : 0 };
      const render = () => {
        const ox = lens.x - R;
        const oy = lens.y - R;
        const t = `translate3d(${ox}px, ${oy}px, 0) scale(${lens.r / R})`;
        lensEl.style.transform = t;
        ring.style.transform = t;
        lensInner.style.transform = `translate3d(${-ox}px, ${-oy}px, 0)`;
        const cx = lens.x - copyBox.x;
        const cy = lens.y - copyBox.y;
        const r = lens.r;
        twin.style.clipPath = `circle(${r}px at ${cx}px ${cy}px)`;
        copy.style.clipPath =
          r > 0.5
            ? `path(evenodd, 'M -2000 -2000 H ${copyBox.w + 2000} V ${copyBox.h + 2000} H -2000 Z M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z')`
            : "none";
      };
      const sizeLensWall = () => {
        lensInner.style.width = `${el.clientWidth}px`;
        lensInner.style.height = `${el.clientHeight}px`;
        const nextR = lensRadius();
        if (lens.r === R) lens.r = nextR; // keep an open lens open at its new size
        R = nextR;
        for (const node of [lensEl, ring]) {
          node.style.width = `${2 * R}px`;
          node.style.height = `${2 * R}px`;
        }
      };
      sizeLensWall();
      measureCopy();
      render();

      // Fit the phone fan to the screen's height on desktop. `zoom` (not scale) so the layout shrinks too.
      const fitBox = q("[data-phone-fit]")[0] as HTMLElement;
      const fitPhone = () => {
        const desktop = window.matchMedia("(min-width: 1024px)").matches;
        const room = window.innerHeight - 150;
        // Desktop: fit the height. Narrow: fit the width (fan is 520px wide), so nothing clips sideways.
        fitBox.style.zoom = desktop
          ? String(Math.min(1, Math.max(0.6, room / FAN_HEIGHT)))
          : String(Math.min(1, (window.innerWidth - 32) / 620));
      };
      const onResize = () => {
        fitPhone();
        sizeLensWall();
        measureCopy();
        render();
      };
      fitPhone();
      window.addEventListener("resize", onResize);

      el.dataset.hero = "ready";
      if (reduce) return () => window.removeEventListener("resize", onResize);

      const xTo = gsap.quickTo(lens, "x", { duration: 0.7, ease: "power3", onUpdate: render });
      const yTo = gsap.quickTo(lens, "y", { duration: 0.7, ease: "power3", onUpdate: render });

      // Depth layers of the fan: each follows the cursor by its own amount, so the stack reads as 3D.
      const layers = q("[data-depth]").map((node) => {
        const depth = Number((node as HTMLElement).dataset.depth);
        return {
          depth,
          x: gsap.quickTo(node, "x", { duration: 1, ease: "power3" }),
          y: gsap.quickTo(node, "y", { duration: 1, ease: "power3" }),
        };
      });

      // Entrance: headline rises out of masks, the phones deal out of one stack (back to front),
      // then the fragments pop out of the fan; the lens opens last.
      const line = SplitText.create(q("[data-headline] [data-line]"), { type: "words", mask: "words" });
      gsap.set(line.masks, { paddingBottom: "0.14em", marginBottom: "-0.14em" });
      gsap.set(line.words, { yPercent: 110 });
      gsap.set(q("[data-fade]"), { autoAlpha: 0, y: 12 });
      gsap.set(q("[data-wall]"), { autoAlpha: 0 });
      const phones = q("[data-fan-phone]");
      const frags = q("[data-fragment]");
      gsap.set(phones, { autoAlpha: 0, y: 140, rotation: 0, xPercent: 0 });
      gsap.set(frags, { autoAlpha: 0, scale: 0.9 });

      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(q("[data-wall]"), { autoAlpha: 1, duration: 1.6, ease: "power1.out" }, 0)
        .to(line.words, { yPercent: 0, duration: 1.2, stagger: 0.08 }, 0.1)
        .to(phones, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.3)
        .to(
          phones,
          {
            rotation: (i: number) => [-12, -3, 7][i] ?? 0,
            xPercent: (i: number) => [-42, -4, 34][i] ?? 0,
            duration: 1.2,
            ease: "expo.inOut",
            stagger: 0.06,
          },
          0.75,
        )
        .to(q("[data-fade]"), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.7)
        .to(frags, { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.12 }, 1.55)
        .to(lens, { r: () => R, duration: 1.1, onUpdate: render }, 0.9)
        .call(measureCopy);

      // Pointer: the lens follows and the fan parallaxes. Idle (or touch): the lens wanders.
      let lastMove = 0;
      const onMove = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        xTo(e.clientX - b.left);
        yTo(e.clientY - b.top);
        if (finePointer) {
          const nx = (e.clientX - b.left) / b.width - 0.5;
          const ny = (e.clientY - b.top) / b.height - 0.5;
          layers.forEach((l) => {
            l.x(nx * 36 * l.depth);
            l.y(ny * 24 * l.depth);
          });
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

      <Container className="relative grid min-h-[100svh] items-end gap-12 pb-14 pt-32 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-10 lg:pt-24 [&>*]:min-w-0">
        <div className="lg:col-span-7">
          {/* The copy, and its redacted twin that only shows inside the lens. */}
          <div className="relative">
            <div data-copy>
              <h1
                data-headline
                aria-label="Say anything. Reveal nothing."
                className="text-[clamp(3.25rem,12vw,6rem)] font-semibold leading-[0.88] tracking-[-0.055em] lg:whitespace-nowrap lg:text-[min(7.4vw,15svh)]"
              >
                <span data-line data-hero-hide aria-hidden="true" className="block">
                  Say anything.
                </span>
                <span data-line data-hero-hide aria-hidden="true" className="block text-primary">
                  <Em>Reveal nothing.</Em>
                </span>
              </h1>
              <p data-fade data-hero-hide className="mt-8 max-w-sm text-lg text-muted-foreground lg:mt-[min(2rem,3svh)]">
                Private messaging with an ID instead of your phone number.
              </p>
            </div>
            <div data-copy-twin aria-hidden="true" className="pointer-events-none absolute inset-0 select-none [&_[data-redact-bar]]:bg-foreground/10" style={{ clipPath: "circle(0px at 0 0)" }}>
              <p className="text-[clamp(3.25rem,12vw,6rem)] font-semibold leading-[0.88] tracking-[-0.055em] lg:whitespace-nowrap lg:text-[min(7.4vw,15svh)]">
                <span className="block">
                  <RedactedWords text="Say anything." />
                </span>
                <span className="block">
                  <Em>
                    <RedactedWords text="Reveal nothing." />
                  </Em>
                </span>
              </p>
              <p className="mt-8 max-w-sm text-lg lg:mt-[min(2rem,3svh)]">
                <RedactedWords text="Private messaging with an ID instead of your phone number." />
              </p>
            </div>
          </div>
          <div data-fade data-hero-hide className="mt-8 flex flex-wrap gap-3 lg:mt-[min(2rem,3svh)]">
            <CtaLink href="/register">Get your AID</CtaLink>
            <CtaLink href="/temporary" variant="outline">
              Try it for 24 hours
            </CtaLink>
          </div>
        </div>

        {/* The fan: three real screens dealt out of one stack, plus fragments breaking out of it. */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div data-phone-fit className="relative h-[640px] w-[520px] shrink-0">
            <div data-depth="0.35" className="absolute inset-0">
              <div data-fan-phone data-hero-hide className="absolute left-1/2 top-6 -ml-[142px]">
                <PhoneShell label="The conversation list, including a temporary account." className="brightness-75">
                  <ScreenTemporary />
                </PhoneShell>
              </div>
            </div>
            <div data-depth="0.65" className="absolute inset-0">
              <div data-fan-phone data-hero-hide className="absolute left-1/2 top-3 -ml-[142px]">
                <PhoneShell label="Message Requests with two people waiting." className="brightness-90">
                  <ScreenInvited />
                </PhoneShell>
              </div>
            </div>
            <div data-depth="1" className="absolute inset-0">
              <div data-fan-phone data-hero-hide className="absolute left-1/2 top-0 -ml-[142px]">
                <PhonePreview />
              </div>
            </div>
            {/* Fragments: real UI pieces and one x-ray note, floating in front of the fan. */}
            <div data-depth="1.5" className="pointer-events-none absolute inset-0">
              <div data-fragment data-hero-hide className="absolute left-[2%] top-[8%] rotate-[-6deg]">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-mono text-sm font-medium text-primary-foreground shadow-elevated">
                  @aid_a8F3kP29
                </span>
              </div>
              <div data-fragment data-hero-hide className="absolute bottom-[10%] right-[-2%] w-56 rotate-[4deg] rounded-2xl border border-border bg-card/95 p-3 shadow-elevated">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">What our server stores</p>
                <p className="mt-2 break-all font-mono text-xs leading-relaxed text-foreground/80">9f2c·a17e·04bd·e3c9·7a51·c0d2·88f1</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
