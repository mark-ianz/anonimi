import type { Person } from "@/lib/marketing/glass";

/** Colours come from what they wear; the page itself stays white. */
const blue = "#2446d8";
const red = "#e2492f";
const yellow = "#f2b01e";
const green = "#0b7a6b";
const ink = "#1c1a1d";

/** The one person on the first screen. They walk in from the right. */
export const visitor: Person[] = [{ x: 0.52, y: 0.37, size: 0.108, skin: "#c98a62", hair: ink, top: blue, cut: "bob", phone: true, pace: 1 }];

/** The passers-by at the end of every page, going both ways as you scroll. */
export const crowd: Person[] = [
  { x: 1.02, y: 0.4, size: 0.1, skin: "#6b432b", hair: ink, top: green, cut: "short", pace: -0.9 },
  { x: -0.12, y: 0.46, size: 0.098, skin: "#f0c3a0", hair: "#7a3b1d", top: yellow, cut: "long", pace: 0.76 },
  { x: 0.84, y: 0.38, size: 0.112, skin: "#c98a62", hair: ink, top: blue, cut: "bun", phone: true, pace: -0.46 },
  { x: 0.2, y: 0.4, size: 0.116, skin: "#8a5a3c", hair: ink, top: red, cut: "cap", pace: 0.68 },
];

export const regular: Person[] = [{ x: 0.5, y: 0.38, size: 0.11, skin: "#8a5a3c", hair: ink, top: red, cut: "cap", pace: 1 }];
export const newcomer: Person[] = [{ x: 0.5, y: 0.38, size: 0.11, skin: "#f0c3a0", hair: "#7a3b1d", top: green, cut: "long", phone: true, pace: 1 }];
export const passerby: Person[] = [{ x: 0.5, y: 0.38, size: 0.11, skin: "#c98a62", hair: ink, top: yellow, cut: "bun", pace: 1 }];
