import { describe, expect, test } from "bun:test";
import { PALETTE } from "../art/palette";
import { publicProjects } from "../data/projects";
import { TYPE_BADGE_STYLES, typeBadges } from "./type-badges";

function channelLuminance(hexByte: number): number {
  const c = hexByte / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  );
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

const paletteValues = new Set<string>(Object.values(PALETTE));

describe("typeBadges", () => {
  test("every visible project gets at least one badge and at most three", () => {
    for (const project of publicProjects) {
      const badges = typeBadges(project.stack);
      expect(badges.length, project.slug).toBeGreaterThanOrEqual(1);
      expect(badges.length, project.slug).toBeLessThanOrEqual(3);
      const uniqueTypes = new Set(badges.map((b) => b.type));
      expect(uniqueTypes.size, project.slug).toBe(badges.length);
    }
  });

  test("every type style uses palette colours with at least 4.5:1 contrast", () => {
    for (const [type, style] of Object.entries(TYPE_BADGE_STYLES)) {
      expect(paletteValues.has(style.background), `${type} bg`).toBe(true);
      expect(paletteValues.has(style.color), `${type} fg`).toBe(true);
      const ratio = contrastRatio(style.background, style.color);
      expect(ratio, `${type} contrast`).toBeGreaterThanOrEqual(4.5);
    }
  });

  test("order is stable and deterministic", () => {
    for (const project of publicProjects) {
      const first = typeBadges(project.stack);
      const second = typeBadges(project.stack);
      expect(first).toEqual(second);
    }

    expect(
      typeBadges(["TypeScript", "React", "Python", "PostgreSQL", "Rust"]).map(
        (b) => b.type,
      ),
    ).toEqual(["Web", "Python", "Data"]);
  });
});
