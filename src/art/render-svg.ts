import { PALETTE, isPaletteKey } from "./palette";

/** Rows of palette characters. Every row has the same length. */
export type Frame = readonly string[];

export interface Sprite {
  readonly width: number;
  readonly height: number;
  readonly frames: readonly Frame[];
}

export interface ColourPath {
  readonly fill: string;
  readonly d: string;
}

/** Returns a list of problems. An empty list means the sprite is valid. */
export function validateSprite(sprite: Sprite): string[] {
  const problems: string[] = [];
  if (sprite.frames.length === 0) problems.push("no frames");
  sprite.frames.forEach((frame, f) => {
    if (frame.length !== sprite.height) {
      problems.push(`frame ${f}: ${frame.length} rows, expected ${sprite.height}`);
    }
    frame.forEach((row, y) => {
      if (row.length !== sprite.width) {
        problems.push(`frame ${f} row ${y}: width ${row.length}, expected ${sprite.width}`);
      }
      for (const char of row) {
        if (char !== "." && !isPaletteKey(char)) {
          problems.push(`frame ${f} row ${y}: unknown colour "${char}"`);
        }
      }
    });
  });
  return problems;
}

/**
 * Merges horizontal runs into one path per colour.
 * Pass `solid` to draw every opaque pixel in one colour, as a silhouette.
 */
export function frameToPaths(
  frame: Frame,
  { solid, x: offsetX = 0, y: offsetY = 0 }: { solid?: string; x?: number; y?: number } = {},
): ColourPath[] {
  const byFill = new Map<string, string>();
  frame.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const char = row[x] ?? ".";
      if (!isPaletteKey(char)) {
        x += 1;
        continue;
      }
      const fill = solid ?? PALETTE[char];
      let end = x + 1;
      while (end < row.length) {
        const next = row[end] ?? ".";
        if (!isPaletteKey(next) || (solid ?? PALETTE[next]) !== fill) break;
        end += 1;
      }
      const run = `M${x + offsetX} ${y + offsetY}h${end - x}v1h-${end - x}z`;
      byFill.set(fill, (byFill.get(fill) ?? "") + run);
      x = end;
    }
  });
  return [...byFill].map(([fill, d]) => ({ fill, d }));
}

/** SVG markup for one frame, for use inside an <svg>. */
export function frameToMarkup(
  frame: Frame,
  options: { solid?: string; x?: number; y?: number } = {},
): string {
  return frameToPaths(frame, options)
    .map(({ fill, d }) => `<path fill="${fill}" d="${d}"/>`)
    .join("");
}
