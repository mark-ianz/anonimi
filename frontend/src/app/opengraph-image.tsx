import { ImageResponse } from "next/og";
import { SITE_TAGLINE } from "@/lib/metadata";

export const alt = "anonimi: Say anything. Reveal nothing. A private messenger with an ID instead of a phone number.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#101214";
const PAPER = "#fafafb";
const ACCENT = "#4777f0";
const MUTED = "#8a8f98";

/** Load Geist from Google Fonts for just the glyphs we draw; fall back to the default font if offline. */
async function loadGeist(weight: 400 | 600, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** Redacted rows behind the type: the brand's one graphic device. */
const ROWS: number[][] = [
  [120, 60, 180, 90, 140],
  [80, 160, 70, 200, 110],
  [150, 90, 130, 60, 170],
  [100, 140, 60, 180, 90],
];

export default async function OpengraphImage() {
  const text = `anonimi${SITE_TAGLINE}Private messenger · anonimi.cloud aid_a8F3kP29`;
  const [regular, semibold] = await Promise.all([loadGeist(400, text), loadGeist(600, text)]);
  const fonts = [
    regular && { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    semibold && { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          color: PAPER,
          padding: "64px 72px",
          fontFamily: "Geist",
          position: "relative",
        }}
      >
        {/* Redaction wall, top right */}
        <div style={{ position: "absolute", top: 56, right: 72, display: "flex", flexDirection: "column", gap: 18 }}>
          {ROWS.map((row, i) => (
            <div key={i} style={{ display: "flex", gap: 14, justifyContent: "flex-end" }}>
              {row.map((w, j) => (
                <div key={j} style={{ width: w * 0.55, height: 18, borderRadius: 4, background: "rgba(250,250,251,0.09)" }} />
              ))}
            </div>
          ))}
        </div>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: PAPER, display: "flex", alignItems: "center", padding: "0 12px", gap: 5 }}>
            <div style={{ width: 21, height: 13, borderRadius: 3, background: INK }} />
            <div style={{ width: 7, height: 13, borderRadius: 3, background: ACCENT }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: -1.2 }}>anonimi</div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 118, fontWeight: 600, letterSpacing: -6, lineHeight: 0.95 }}>Say anything.</div>
          <div style={{ fontSize: 118, fontWeight: 600, letterSpacing: -6, lineHeight: 0.95, color: ACCENT }}>Reveal nothing.</div>
        </div>

        {/* Footer row: phone number redacted, AID shown */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30, color: MUTED }}>
          <span>Private messenger · anonimi.cloud</span>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 150, height: 30, borderRadius: 6, background: PAPER }} />
            <div style={{ display: "flex", padding: "8px 18px", borderRadius: 999, background: ACCENT, color: PAPER, fontSize: 28 }}>
              aid_a8F3kP29
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
