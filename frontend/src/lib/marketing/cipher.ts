/** Deterministic fake ciphertext: same text, same gibberish, roughly proportional length. */
export function toCiphertext(text: string): string {
  let h = 2166136261;
  const out: string[] = [];
  const groups = Math.max(3, Math.ceil(text.length / 4));
  for (let i = 0; i < groups; i++) {
    const ch = text.charCodeAt(i % Math.max(1, text.length)) || 0;
    h = Math.imul(h ^ (ch + i * 31), 16777619) >>> 0;
    out.push(h.toString(16).padStart(8, "0").slice(0, 4));
  }
  return out.join("·");
}
