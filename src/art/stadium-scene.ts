import { frameToMarkup, type Frame } from "./render-svg";
import { SCENE_SPRITES } from "./scene-sprites";

type Theme = "day" | "night";
type Point = readonly [number, number];

const WIDTH = 384;
const HEIGHT = 160;

const COLOURS = {
  day: {
    sky: ["#5d86bd", "#7fa3c9", "#a9bccb", "#d6cbb4", "#ead4aa", "#f4bd83"],
    cloud: ["#fff4dc", "#ead4aa"],
    stand: "#3a4466", tier: "#5a6988", roof: "#c0cbdc", mast: "#5a6988", lamp: "#ead4aa",
    boards: ["#be4a2f", "#124e89", "#feae34", "#265c42", "#68386c", "#c0cbdc"],
    grass: ["#3e8948", "#4a9b4c"], line: "#e4f0d0", shadow: "#265c42",
  },
  night: {
    sky: ["#14111f", "#1e1a34", "#2c2250", "#432c62", "#603669", "#86466c"],
    cloud: ["#4a3a6a", "#352a54"],
    stand: "#1d1b30", tier: "#2f3152", roof: "#5a6988", mast: "#8b9bb4", lamp: "#ffffff",
    boards: ["#9e2835", "#124e89", "#be4a2f", "#193c3e", "#68386c", "#5a6988"],
    grass: ["#265c42", "#2f7048"], line: "#a9c4b0", shadow: "#193c3e",
  },
} as const;

/** Crowd shirt and hair keys. The calm set keeps the left side quiet behind text. */
const CROWD = {
  day: {
    calm: { shirts: "uddgvBd", hair: "nnN", skin: "hHHE" },
    busy: { shirts: "robylsmwOY", hair: "knNEy", skin: "ehHE" },
  },
  night: {
    calm: { shirts: "nuunvBu", hair: "kkn", skin: "EENH" },
    busy: { shirts: "RoBylvmdOr", hair: "knNE", skin: "hHEN" },
  },
} as const;

const CLUSTER_WIDTH = 16;
const CLUSTER_HEIGHT = 9;
const CLUSTER_VARIANTS = 6;
const CROWD_ROWS = 9;

/** Small deterministic generator, so the same scene is drawn every time. */
function seeded(seed: number): (limit: number) => number {
  let state = seed;
  return (limit) => {
    state = (state * 48271) % 2147483647;
    return state % limit;
  };
}

/** One spectator, five pixels wide: s skin, h hair, c shirt, k shade. */
const PERSON: Frame = [".hhh.", ".sss.", ".hsk.", "cccck", "ccckk", "ccckk", "ccckk"];
const CHEERING: Frame = ["shhhs", "csssc", "csssc", "cccck", ".cck.", ".cck.", ".cck."];

/** Three people with gaps between them, at slightly different heights. */
function cluster(random: (limit: number) => number, tones: { shirts: string; hair: string; skin: string }): Frame {
  const grid = Array.from({ length: CLUSTER_HEIGHT }, () => Array<string>(CLUSTER_WIDTH).fill("."));
  const pick = (keys: string) => keys[random(keys.length)] ?? ".";
  for (let person = 0; person < 3; person += 1) {
    const x = person * 5 + random(2);
    const y = random(3);
    const colours: Record<string, string> = { c: pick(tones.shirts), h: pick(tones.hair), s: pick(tones.skin), k: "n" };
    (random(7) === 0 ? CHEERING : PERSON).forEach((line, dy) => {
      [...line].forEach((mark, dx) => {
        const key = colours[mark];
        const row = grid[y + dy];
        if (key && row && x + dx < CLUSTER_WIDTH) row[x + dx] = key;
      });
    });
  }
  return grid.map((row) => row.join(""));
}

const rect = (x: number, y: number, w: number, h: number, fill: string, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`;

/** Fills a shape one pixel row at a time, so every edge stays stepped. */
function raster(y0: number, y1: number, span: (y: number) => Point | undefined, fill: string, extra = ""): string {
  let d = "";
  for (let y = y0; y < y1; y += 1) {
    const found = span(y + 0.5);
    if (!found) continue;
    const from = Math.max(0, Math.round(found[0]));
    const to = Math.min(WIDTH, Math.round(found[1]));
    if (to > from) d += `M${from} ${y}h${to - from}v1h${from - to}z`;
  }
  return `<path fill="${fill}" d="${d}"${extra}/>`;
}

const ellipseSpan = (cx: number, cy: number, rx: number, ry: number) => (y: number): Point | undefined => {
  const t = 1 - ((y - cy) / ry) ** 2;
  return t > 0 ? [cx - rx * Math.sqrt(t), cx + rx * Math.sqrt(t)] : undefined;
};

/** Top edge of the stand: the two ends rise, the middle dips. */
const standTop = (x: number) => Math.round(54 - 16 * ((x - WIDTH / 2) / (WIDTH / 2)) ** 2);

function sky(theme: Theme, id: string): string {
  const c = COLOURS[theme];
  const edges = [0, 14, 24, 33, 40, 47, 70];
  let out = c.sky.map((fill, i) => rect(0, edges[i] ?? 0, WIDTH, (edges[i + 1] ?? 0) - (edges[i] ?? 0), fill)).join("");
  if (theme === "night") {
    const random = seeded(77);
    for (let i = 0; i < 26; i += 1) {
      const x = 4 + random(376);
      const y = 2 + random(28);
      out += rect(x, y, 1, 1, i % 3 ? "#8b9bb4" : "#ffffff", i % 4 === 0 ? ` class="${id}twinkle"` : "");
    }
  } else {
    // low sun
    out += raster(14, 34, ellipseSpan(246, 24, 10, 10), "#fee761") + raster(17, 31, ellipseSpan(244, 22, 6, 6), "#fff4b0");
  }
  const cloud = (x: number, y: number, scale: number, delay: number) => {
    const lobes = [[0, 0, 13, 5], [10, -4, 9, 7], [21, -1, 11, 5], [30, 1, 8, 3]] as const;
    const body = lobes
      .map(([dx, dy, rx, ry]) =>
        raster(y + dy - ry, y + 2, ellipseSpan(x + dx * scale, y + dy, rx * scale, ry), c.cloud[0]))
      .join("");
    const belly = rect(Math.round(x - 10 * scale), y + 1, Math.round(45 * scale), 2, c.cloud[1]);
    return `<g class="${id}cloud" style="animation-delay:-${delay}s">${body}${belly}</g>`;
  };
  return out + cloud(50, 15, 0.8, 0) + cloud(172, 27, 1, 14) + cloud(296, 11, 0.9, 27);
}

function floodlight(theme: Theme, x: number): string {
  const c = COLOURS[theme];
  let out = "";
  if (theme === "night") {
    // Flat beam and halo, built from stepped shapes.
    const lean = x < WIDTH / 2 ? 1 : -1;
    out += raster(16, 104, (y) => {
      const step = Math.floor((y - 16) / 8);
      const mid = x + lean * step * 5;
      return [mid - 9 - step * 3, mid + 9 + step * 3];
    }, "#fff4c8", ` opacity=".07"`);
    for (const [rx, ry] of [[24, 15], [18, 11], [13, 8]] as const) {
      out += raster(12 - ry, 12 + ry, ellipseSpan(x, 12, rx, ry), "#fff4c8", ` opacity=".1"`);
    }
  }
  out += rect(x - 4, 18, 1, 50, c.mast) + rect(x + 3, 18, 1, 50, c.mast);
  for (let y = 20; y < 62; y += 7) {
    out += rect(x - 3, y, 6, 1, c.mast) + rect(x - 2, y + 2, 2, 2, c.mast) + rect(x, y + 4, 2, 2, c.mast);
  }
  out += rect(x - 12, 5, 24, 14, "#181425") + rect(x - 11, 6, 22, 12, "#3a4466");
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const lx = x - 10 + col * 5;
      const ly = 7 + row * 5;
      out += rect(lx, ly, 4, 4, c.lamp) + rect(lx + 1, ly + 1, 2, 2, theme === "night" ? "#fee761" : "#c0cbdc");
    }
  }
  return out;
}

function crowd(theme: Theme, id: string): { defs: string; body: string } {
  const random = seeded(1899);
  let defs = "";
  for (const zone of ["calm", "busy"] as const) {
    for (let v = 0; v < CLUSTER_VARIANTS; v += 1) {
      defs += `<g id="${id}${zone}${v}">${frameToMarkup(cluster(random, CROWD[theme][zone]))}</g>`;
    }
  }
  const c = COLOURS[theme];
  let body = raster(38, 100, (y) => {
    // Everything below the curved top edge. The curve is symmetric about the middle.
    if (y >= standTop(WIDTH / 2)) return [0, WIDTH];
    return undefined;
  }, c.stand);
  for (let x = 0; x < WIDTH; x += 8) {
    const top = standTop(x + 4);
    body += rect(x, top, 8, 100 - top, c.stand) + rect(x, top - 2, 8, 2, c.roof) + rect(x, top, 8, 1, "#181425");
  }
  for (let row = 0; row < CROWD_ROWS; row += 1) {
    let people = "";
    const shift = (row % 2) * 8;
    for (let x = -shift; x < WIDTH; x += CLUSTER_WIDTH) {
      const y = standTop(x + 8) + 3 + row * 7;
      if (y > 96) continue;
      // ragged boundary, so the quiet side does not end in a straight line
      const zone = x + 8 < WIDTH * 0.45 - 24 + random(40) ? "calm" : "busy";
      people += `<use href="#${id}${zone}${random(CLUSTER_VARIANTS)}" x="${x}" y="${y}"/>`;
    }
    body += `<g class="${id}bob" style="animation-delay:-${((row * 0.37) % 1.4).toFixed(2)}s">${people}</g>`;
  }
  // walkway rail splitting the two tiers, and stair aisles
  for (let x = 0; x < WIDTH; x += 8) body += rect(x, standTop(x + 4) + 30, 8, 2, c.tier);
  for (const x of [62, 190, 318]) {
    const top = standTop(x) + 2;
    body += rect(x, top, 5, 100 - top, c.tier);
    for (let y = top + 2; y < 98; y += 4) body += rect(x, y, 5, 1, c.stand);
  }
  return { defs, body };
}

function flags(theme: Theme, id: string): string {
  const spots = [[204, 66, "#f77622", "#181425"], [252, 78, "#2ce8f5", "#124e89"], [340, 60, "#fee761", "#be4a2f"], [366, 80, "#f77622", "#ffffff"]] as const;
  return spots
    .map(([x, y, main, stripe], i) => {
      const wave = (frame: number) => {
        let out = "";
        for (let col = 0; col < 12; col += 1) {
          const lift = (Math.floor((col + frame * 3) / 3) % 2) * (col > 1 ? 1 : 0);
          out += rect(x + 1 + col, y + lift, 1, 8, main) + rect(x + 1 + col, y + 3 + lift, 1, 2, stripe);
        }
        return out;
      };
      const delay = `style="animation-delay:-${(i * 0.23).toFixed(2)}s"`;
      const dim = theme === "night" ? ` opacity=".85"` : "";
      return `<g${dim}>${rect(x, y - 1, 1, 18, "#c0cbdc")}<g class="${id}a" ${delay}>${wave(0)}</g><g class="${id}b" ${delay}>${wave(1)}</g></g>`;
    })
    .join("");
}

function boards(theme: Theme): string {
  const c = COLOURS[theme];
  let out = rect(0, 98, WIDTH, 13, "#181425");
  for (let i = 0; i < 12; i += 1) {
    const x = i * 32;
    const fill = c.boards[i % c.boards.length] ?? c.stand;
    const mark = c.boards[(i + 2) % c.boards.length] ?? c.stand;
    out += rect(x + 1, 99, 30, 10, fill) + rect(x + 1, 99, 30, 1, "#ffffff", ` opacity=".25"`);
    // Abstract blocks only: no lettering, no marks.
    if (x > WIDTH * 0.45) {
      out += i % 2
        ? rect(x + 6, 102, 4, 4, mark) + rect(x + 13, 102, 13, 4, mark)
        : rect(x + 7, 101, 3, 6, mark) + rect(x + 14, 101, 3, 6, mark) + rect(x + 21, 101, 3, 6, mark);
    }
  }
  return out;
}

function pitch(theme: Theme): string {
  const c = COLOURS[theme];
  let out = rect(0, 110, WIDTH, HEIGHT - 110, c.grass[0]);
  // Mown stripes fan out from a far vanishing point.
  const edge = (i: number, y: number) => WIDTH / 2 + i * 26 * ((y - 40) / 80);
  for (let i = -10; i < 10; i += 2) {
    out += raster(110, HEIGHT, (y) => [edge(i, y), edge(i + 1, y)], c.grass[1]);
  }
  out += rect(0, 115, WIDTH, 1, c.line) + rect(WIDTH / 2, 116, 1, HEIGHT - 116, c.line);
  const outer = ellipseSpan(WIDTH / 2, 137, 60, 16);
  const inner = ellipseSpan(WIDTH / 2, 137, 57, 14.6);
  out += raster(121, 154, (y) => {
    const a = outer(y);
    if (!a) return undefined;
    const b = inner(y);
    return b ? [a[0], b[0]] : a;
  }, c.line);
  out += raster(121, 154, (y) => {
    const a = outer(y);
    const b = inner(y);
    return a && b ? [b[1], a[1]] : undefined;
  }, c.line);
  out += rect(WIDTH / 2 - 2, 136, 5, 2, c.line);
  return out + rect(0, 110, WIDTH, 2, "#181425", ` opacity=".35"`);
}

function actors(theme: Theme, id: string): string {
  const c = COLOURS[theme];
  const { trainer, companion, ball } = SCENE_SPRITES;
  const shadow = (cx: number, cy: number, rx: number) =>
    raster(cy - 3, cy + 3, ellipseSpan(cx, cy, rx, 3), c.shadow);
  const idle = (frames: readonly Frame[], x: number, y: number, name: string) =>
    frames
      .map((frame, i) =>
        `<g class="${id}${i ? "b" : "a"} ${id}${name}">${frameToMarkup(frame, { x, y })}</g>`)
      .join("");
  const spin = ball.frames
    .map((frame, i) =>
      `<g class="${id}spin" style="animation-delay:-${(((4 - i) % 4) * 0.2).toFixed(1)}s"${i ? ` opacity="0"` : ""}>${frameToMarkup(frame, { x: 261, y: 140 })}</g>`)
    .join("");
  return (
    shadow(284, 151, 17) + shadow(316, 151, 11) + shadow(266, 151, 7) +
    idle(trainer.frames, 268, 112, "trainer") +
    idle(companion.frames, 307, 129, "companion") +
    `<g class="${id}roll">${spin}</g>`
  );
}

function styles(id: string): string {
  return `<style>
.${id}a{animation:${id}first 1.6s steps(1) infinite}
.${id}b{opacity:0;animation:${id}second 1.6s steps(1) infinite}
.${id}companion{animation-duration:1.1s}
.${id}bob{animation:${id}bob 1.4s steps(1) infinite}
.${id}cloud{animation:${id}drift 40s steps(24) infinite alternate}
.${id}roll{animation:${id}roll 3.2s steps(1) infinite}
.${id}spin{animation:${id}spin .8s steps(1) infinite}
.${id}twinkle{animation:${id}first 2.4s steps(1) infinite}
@keyframes ${id}first{0%{opacity:1}50%{opacity:0}}
@keyframes ${id}second{0%{opacity:0}50%{opacity:1}}
@keyframes ${id}bob{0%{transform:translateY(0)}50%{transform:translateY(-1px)}}
@keyframes ${id}drift{to{transform:translateX(24px)}}
@keyframes ${id}roll{0%{transform:translateX(0)}12%{transform:translateX(-1px)}25%{transform:translateX(-3px)}37%{transform:translateX(-4px)}50%{transform:translateX(-3px)}62%{transform:translateX(-1px)}75%{transform:translateX(0)}}
@keyframes ${id}spin{0%{opacity:1}25%{opacity:0}}
@media (prefers-reduced-motion: reduce){[class^="${id}"]{animation:none!important}}
</style>`;
}

/**
 * The opening scene as a self-contained SVG, usable inline or through <img>.
 * Pass `cast: false` to leave out the player, creature and ball.
 */
export function stadiumScene({
  theme,
  cast = true,
}: {
  theme: Theme;
  cast?: boolean;
}): string {
  const id = `stadium-${theme}-`;
  const stands = crowd(theme, id);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" shape-rendering="crispEdges" role="img" aria-label="Pixel art football stadium${cast ? " with a young player, a small creature and a ball" : ""}">` +
    styles(id) +
    `<defs>${stands.defs}</defs>` +
    sky(theme, id) +
    floodlight(theme, 24) +
    floodlight(theme, 360) +
    stands.body +
    flags(theme, id) +
    boards(theme) +
    pitch(theme) +
    (cast ? actors(theme, id) : "") +
    `</svg>`
  );
}
