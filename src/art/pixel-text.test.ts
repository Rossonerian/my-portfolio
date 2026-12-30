import { describe, expect, test } from "bun:test";
import {
  measurePixelText,
  pixelText,
  SUPPORTED_PIXEL_CHARS,
} from "./pixel-text";

const REQUIRED_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,:;-+/&()'?!#";

const README_ART_STRINGS = [
  "Hardhik Bhatia",
  "AI systems, dev tools, apps",
  "Contributions load daily",
  "Agent Office",
  "Pixel office for AI coding agents",
  "Pearl",
  "Native Mac assistant, kept local",
  "Karmi",
  "AI assistant with clear limits",
  "PaisaProof",
  "Checks financial claims",
  "GlassMail",
  "Local-first Android email",
  "In play",
  "Shipped",
  "Sealed",
];

describe("pixelText", () => {
  test("supports every required character", () => {
    for (const ch of REQUIRED_CHARS) {
      expect(SUPPORTED_PIXEL_CHARS).toContain(ch);
      const res = pixelText(ch, { x: 0, y: 0, scale: 1, fill: "#181425" });
      expect(res.width).toBeGreaterThan(0);
    }
  });

  test("supports every character used in the README art", () => {
    for (const str of README_ART_STRINGS) {
      const res = pixelText(str, { x: 4, y: 6, scale: 2, fill: "#181425" });
      expect(res.width).toBe(measurePixelText(str, 2));
      expect(res.markup).toMatch(/^<path fill="#181425" d="M/);
    }
  });

  test("merges horizontal runs into a single path and computes exact widths", () => {
    const single = pixelText("H", { x: 10, y: 20, scale: 1, fill: "#000000" });
    expect(single.width).toBe(5);
    expect(single.markup.match(/<path /g)?.length).toBe(1);

    const pair = pixelText("Hi", { x: 0, y: 0, scale: 2, fill: "#181425" });
    // H (5) + gap (1) + i (1) = 7 units * scale 2 = 14
    expect(pair.width).toBe(14);
    expect(pair.markup.match(/<path /g)?.length).toBe(1);

    const empty = pixelText("", { x: 0, y: 0, scale: 2, fill: "#181425" });
    expect(empty).toEqual({ markup: "", width: 0 });
  });

  test("renders lowercase descenders below the 7px cap baseline", () => {
    for (const ch of ["g", "j", "p", "q", "y"]) {
      const { markup } = pixelText(ch, { x: 0, y: 0, scale: 1, fill: "#181425" });
      expect(markup).toMatch(/M\d+ [78]h/);
    }
  });

  test("throws on unknown characters", () => {
    expect(() =>
      pixelText("hello~world", { x: 0, y: 0, scale: 1, fill: "#181425" }),
    ).toThrow();
    expect(() => measurePixelText("★")).toThrow();
  });
});
