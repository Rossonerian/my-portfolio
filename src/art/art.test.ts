import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { artFiles } from "../../scripts/build-art";
import { projects } from "../data/projects";
import { CREATURES } from "./creatures";
import { frameToMarkup, frameToPaths, validateSprite, type Sprite } from "./render-svg";
import { SCENE_SPRITES } from "./scene-sprites";
import { stadiumScene } from "./stadium-scene";

const sprites = Object.entries<Sprite>({ ...CREATURES, ...SCENE_SPRITES });

describe("sprites", () => {
  test.each(sprites)("%s is valid", (_name, sprite) => {
    expect(validateSprite(sprite)).toEqual([]);
  });

  test("every visible project has a creature", () => {
    const missing = projects
      .filter((project) => !Object.hasOwn(CREATURES, project.slug));
    expect(missing.map((project) => project.slug)).toEqual([]);
  });
});

describe("renderer", () => {
  test("merges runs and skips transparent pixels", () => {
    expect(frameToPaths(["kk.k"])).toEqual([
      { fill: "#181425", d: "M0 0h2v1h-2zM3 0h1v1h-1z" },
    ]);
  });

  test("silhouette uses a single colour", () => {
    expect(frameToMarkup(["kwr"], { solid: "#000000" })).toBe(
      '<path fill="#000000" d="M0 0h3v1h-3z"/>',
    );
  });

  test("reports bad rows and colours", () => {
    expect(validateSprite({ width: 2, height: 1, frames: [["k?k"]] })).toHaveLength(2);
  });
});

describe.each(["day", "night"] as const)("stadium scene, %s", (theme) => {
  const svg = stadiumScene({ theme });

  test("is self-contained", () => {
    expect(svg).not.toMatch(/<script|<image|@import|url\(\s*["']?https?:|href="https?:/i);
  });

  test("stops moving under reduced motion", () => {
    expect(svg).toContain("prefers-reduced-motion: reduce");
  });

  test("stays small and deterministic", () => {
    expect(svg.length).toBeLessThan(120_000);
    expect(stadiumScene({ theme })).toBe(svg);
  });
});

test("generated art files match the sprites", () => {
  for (const [path, content] of Object.entries(artFiles())) {
    expect(readFileSync(path, "utf8") === content, path).toBe(true);
  }
});
