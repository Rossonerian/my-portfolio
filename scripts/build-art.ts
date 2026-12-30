import { mkdirSync, writeFileSync } from "node:fs";
import { frameToMarkup } from "../src/art/render-svg";
import { SCENE_SPRITES } from "../src/art/scene-sprites";
import { stadiumScene } from "../src/art/stadium-scene";

/** Files drawn from the sprites. Run `bun run art:build` after changing one. */
export function artFiles(): Record<string, string> {
  const { ball } = SCENE_SPRITES;
  return {
    "public/art/stadium-day.svg": stadiumScene({ theme: "day", cast: false }),
    "public/art/stadium-night.svg": stadiumScene({ theme: "night", cast: false }),
    "public/favicon.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ball.width} ${ball.height}" shape-rendering="crispEdges">${frameToMarkup(ball.frames[0])}</svg>`,
  };
}

if (import.meta.main) {
  mkdirSync("public/art", { recursive: true });
  for (const [path, content] of Object.entries(artFiles())) {
    writeFileSync(path, content);
    console.log(`${path} ${content.length} bytes`);
  }
}
