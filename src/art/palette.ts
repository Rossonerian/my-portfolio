/** Shared sprite palette. One character per colour, "." is transparent. */
export const PALETTE = {
  k: "#181425", // ink, used for outlines
  n: "#262b44",
  u: "#3a4466",
  d: "#5a6988",
  g: "#8b9bb4",
  s: "#c0cbdc",
  w: "#ffffff",
  r: "#e43b44",
  R: "#9e2835",
  o: "#f77622",
  O: "#be4a2f",
  y: "#feae34",
  Y: "#fee761",
  l: "#63c74d",
  G: "#3e8948",
  D: "#265c42",
  t: "#193c3e",
  c: "#2ce8f5",
  b: "#0099db",
  B: "#124e89",
  p: "#f6757a",
  m: "#b55088",
  v: "#68386c",
  h: "#e8b796",
  H: "#c28569",
  E: "#b86f50",
  N: "#733e39",
  e: "#ead4aa",
} as const satisfies Record<string, string>;

export type PaletteKey = keyof typeof PALETTE;

export function isPaletteKey(char: string): char is PaletteKey {
  return Object.hasOwn(PALETTE, char);
}
