import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const WIDTH = 384;
const HEIGHT = 112;

const GLYPHS = {
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###.", ".....", "....."],
  "1": [".#.", "##.", ".#.", ".#.", ".#.", ".#.", "###", "...", "..."],
  "2": [".###.", "#...#", "....#", "..##.", ".#...", "#....", "#####", ".....", "....."],
  "3": ["####.", "....#", "....#", ".###.", "....#", "....#", "####.", ".....", "....."],
  "4": ["#...#", "#...#", "#...#", "#####", "....#", "....#", "....#", ".....", "....."],
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###.", ".....", "....."],
  "6": [".###.", "#....", "####.", "#...#", "#...#", "#...#", ".###.", ".....", "....."],
  "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#...", ".....", "....."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###.", ".....", "....."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###.", ".....", "....."],
  a: [".....", ".....", ".###.", "....#", ".####", "#...#", ".####", ".....", "....."],
  b: ["#....", "#....", "####.", "#...#", "#...#", "#...#", "####.", ".....", "....."],
  c: ["....", "....", ".###", "#...", "#...", "#...", ".###", "....", "...."],
  e: [".....", ".....", ".###.", "#...#", "#####", "#....", ".####", ".....", "....."],
  h: ["#....", "#....", "####.", "#...#", "#...#", "#...#", "#...#", ".....", "....."],
  i: ["#", ".", "#", "#", "#", "#", "#", ".", "."],
  l: ["#", "#", "#", "#", "#", "#", "#", ".", "."],
  n: ["....", "....", "###.", "#..#", "#..#", "#..#", "#..#", "....", "...."],
  o: [".....", ".....", ".###.", "#...#", "#...#", "#...#", ".###.", ".....", "....."],
  r: ["....", "....", "#.##", "##..", "#...", "#...", "#...", "....", "...."],
  s: ["....", "....", ".###", "#...", ".##.", "...#", "###.", "....", "...."],
  t: [".#..", ".#..", "####", ".#..", ".#..", ".#..", "..##", "....", "...."],
  u: ["....", "....", "#..#", "#..#", "#..#", "#..#", ".###", "....", "...."],
  y: [".....", ".....", "#...#", "#...#", "#...#", ".####", "....#", "#...#", ".###."],
};

const BALL_SPRITE = [
  "..#####..",
  ".#wwnnn#.",
  "#wwwwwss#",
  "#wwnnnws#",
  "#wwnnnws#",
  "#swwwwws#",
  "#sswwwss#",
  ".#nnssn#.",
  "..#####..",
];

const THEMES = {
  day: {
    border: "#181425",
    surface: "#fffaf0",
    text: "#181425",
    grass: "#4a9b4c",
    grassAlt: "#3e8948",
    line: "#fffaf0",
    turf: ["#265c42", "#3e8948", "#63c74d", "#a7f070", "#fee761"],
  },
  night: {
    border: "#5a6988",
    surface: "#262b44",
    text: "#f4f1e8",
    grass: "#1f4735",
    grassAlt: "#193c3e",
    line: "#a9c4b0",
    turf: ["#142429", "#193c3e", "#265c42", "#3e8948", "#63c74d"],
  },
};

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function rect(x, y, w, h, fill, extra = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`;
}

function renderPixelText(text, x, y, fill) {
  let cursor = 0;
  let d = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const glyph = GLYPHS[ch];
    if (!glyph) {
      throw new Error(`Unsupported glyph in pitch caption: ${JSON.stringify(ch)}`);
    }
    for (let row = 0; row < glyph.length; row += 1) {
      const line = glyph[row];
      let col = 0;
      while (col < line.length) {
        if (line[col] !== "#") {
          col += 1;
          continue;
        }
        let end = col + 1;
        while (end < line.length && line[end] === "#") end += 1;
        d += `M${x + cursor + col} ${y + row}h${end - col}v1h-${end - col}z`;
        col = end;
      }
    }
    cursor += glyph[0].length + 1;
  }
  const width = cursor > 0 ? cursor - 1 : 0;
  return { markup: d ? `<path fill="${fill}" d="${d}"/>` : "", width };
}

function renderBall(x, y, className) {
  let dark = "";
  let white = "";
  let shade = "";
  let panel = "";
  for (let row = 0; row < BALL_SPRITE.length; row += 1) {
    const line = BALL_SPRITE[row];
    for (let col = 0; col < line.length; col += 1) {
      const ch = line[col];
      const cmd = `M${x + col} ${y + row}h1v1h-1z`;
      if (ch === "#") dark += cmd;
      else if (ch === "w") white += cmd;
      else if (ch === "s") shade += cmd;
      else if (ch === "n") panel += cmd;
    }
  }
  return (
    `<g class="${className}">` +
    `<path fill="#181425" d="${dark}"/>` +
    `<path fill="#ffffff" d="${white}"/>` +
    `<path fill="#c0cbdc" d="${shade}"/>` +
    `<path fill="#262b44" d="${panel}"/>` +
    `</g>`
  );
}

function steppedCircle(cx, cy, r, fill) {
  let d = "";
  for (let dy = -r; dy <= r; dy += 1) {
    for (let dx = -r; dx <= r; dx += 1) {
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= r - 0.8 && dist <= r + 0.3) {
        d += `M${cx + dx} ${cy + dy}h1v1h-1z`;
      }
    }
  }
  return `<path fill="${fill}" opacity="0.55" d="${d}"/>`;
}

function parseArgs(argv) {
  let fixture = null;
  let outDir = dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--fixture") {
      fixture = argv[i + 1] ?? null;
      i += 1;
    } else if (arg === "--out") {
      outDir = argv[i + 1] ?? outDir;
      i += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return { fixture, outDir };
}

function extractCalendar(raw) {
  const calendar =
    raw?.data?.user?.contributionsCollection?.contributionCalendar ??
    raw?.contributionCalendar ??
    raw;
  if (!calendar || typeof calendar !== "object") {
    throw new Error("Missing contributionCalendar in response");
  }
  const { totalContributions, weeks } = calendar;
  if (!Number.isInteger(totalContributions) || totalContributions < 0) {
    throw new Error(`Invalid totalContributions: ${String(totalContributions)}`);
  }
  if (!Array.isArray(weeks) || weeks.length === 0) {
    throw new Error("Missing or empty weeks array");
  }
  for (const week of weeks) {
    if (!week || !Array.isArray(week.contributionDays)) {
      throw new Error("Invalid week entry: missing contributionDays");
    }
    for (const day of week.contributionDays) {
      if (!day || !Number.isInteger(day.contributionCount) || day.contributionCount < 0) {
        throw new Error(`Invalid contributionCount: ${String(day?.contributionCount)}`);
      }
      if (typeof day.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day.date)) {
        throw new Error(`Invalid date: ${String(day?.date)}`);
      }
    }
  }
  return {
    totalContributions,
    weeks: weeks.slice(-53),
  };
}

async function fetchCalendar(token, owner) {
  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }`;

  const maxAttempts = 3; // initial + 2 retries on 429/5xx
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "matchday-region-pitch-generator",
      },
      body: JSON.stringify({ query, variables: { login: owner } }),
      signal: AbortSignal.timeout(15000),
    });

    if ((res.status === 429 || (res.status >= 500 && res.status < 600)) && attempt < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      continue;
    }

    if (!res.ok) {
      throw new Error(`GitHub GraphQL error: HTTP ${res.status}`);
    }

    const payload = await res.json();
    if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
      throw new Error(`GitHub GraphQL returned errors: ${payload.errors[0]?.message ?? "unknown"}`);
    }
    return extractCalendar(payload);
  }

  throw new Error("Exhausted retries fetching GitHub contributions");
}

function shadeIndex(count, maxCount) {
  if (count === 0) return 0;
  if (maxCount <= 4) return Math.min(4, count);
  return Math.min(4, Math.ceil((count / maxCount) * 4));
}

function renderPitchSvg(theme, calendar) {
  const c = THEMES[theme];
  const id = `pitch-${theme}-`;
  const pitchTop = 3;
  const pitchBottom = 83;
  const pitchHeight = pitchBottom - pitchTop;

  const stripes = 12;
  const stripeW = Math.floor((WIDTH - 6) / stripes);
  let turfStripes = "";
  for (let i = 0; i < stripes; i += 1) {
    const sx = 3 + i * stripeW;
    const sw = i === stripes - 1 ? WIDTH - 3 - sx : stripeW;
    turfStripes += rect(sx, pitchTop, sw, pitchHeight, i % 2 === 0 ? c.grass : c.grassAlt);
  }

  const lines =
    rect(12, 8, WIDTH - 24, 1, c.line, ' opacity="0.55"') +
    rect(12, 77, WIDTH - 24, 1, c.line, ' opacity="0.55"') +
    rect(12, 8, 1, 70, c.line, ' opacity="0.55"') +
    rect(WIDTH - 13, 8, 1, 70, c.line, ' opacity="0.55"') +
    rect(WIDTH / 2, 8, 1, 70, c.line, ' opacity="0.55"') +
    rect(12, 24, 16, 1, c.line, ' opacity="0.55"') +
    rect(12, 60, 16, 1, c.line, ' opacity="0.55"') +
    rect(28, 24, 1, 37, c.line, ' opacity="0.55"') +
    rect(WIDTH - 28, 24, 16, 1, c.line, ' opacity="0.55"') +
    rect(WIDTH - 28, 60, 16, 1, c.line, ' opacity="0.55"') +
    rect(WIDTH - 29, 24, 1, 37, c.line, ' opacity="0.55"') +
    steppedCircle(WIDTH / 2, 43, 15, c.line);

  let maxCount = 0;
  let busiestWeek = Math.floor(calendar.weeks.length / 2);
  let busiestSum = -1;
  calendar.weeks.forEach((week, wIdx) => {
    let weekSum = 0;
    for (const day of week.contributionDays) {
      if (day.contributionCount > maxCount) maxCount = day.contributionCount;
      weekSum += day.contributionCount;
    }
    if (weekSum > busiestSum) {
      busiestSum = weekSum;
      busiestWeek = wIdx;
    }
  });

  const weekCount = calendar.weeks.length;
  const gridW = weekCount * 6 - 1;
  const gridX = Math.round((WIDTH - gridW) / 2);
  const gridY = 22;

  const tilesByShade = ["", "", "", "", ""];
  calendar.weeks.forEach((week, wIdx) => {
    week.contributionDays.slice(0, 7).forEach((day, dIdx) => {
      const s = shadeIndex(day.contributionCount, maxCount);
      const tx = gridX + wIdx * 6;
      const ty = gridY + dIdx * 6;
      tilesByShade[s] += `M${tx} ${ty}h5v5h-5z`;
    });
  });

  const tilesMarkup = tilesByShade
    .map((d, s) => (d ? `<path fill="${c.turf[s]}" d="${d}"/>` : ""))
    .join("");

  const ballX = gridX + busiestWeek * 6 - 2;
  const ballY = gridY - 2;
  const ball = renderBall(ballX, ballY, `${id}ball`);

  const caption = `${calendar.totalContributions} contributions in the last year`;
  const captionText = renderPixelText(caption, 14, 92, c.text);

  const css = `<style>
.${id}ball{animation:${id}step 2.8s steps(1) infinite}
@keyframes ${id}step{
  0%{transform:translateY(0)}
  16%{transform:translateY(6px)}
  33%{transform:translateY(12px)}
  50%{transform:translateY(18px)}
  66%{transform:translateY(24px)}
  83%{transform:translateY(12px)}
}
@media (prefers-reduced-motion: reduce){.${id}ball{animation:none!important}}
</style>`;

  const label = escapeXml(`Contribution pitch: ${caption}`);

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" shape-rendering="crispEdges" role="img" aria-label="${label}">` +
    css +
    rect(0, 0, WIDTH, HEIGHT, c.border) +
    turfStripes +
    lines +
    tilesMarkup +
    ball +
    rect(3, pitchBottom, WIDTH - 6, 3, c.border) +
    rect(3, pitchBottom + 3, WIDTH - 6, HEIGHT - pitchBottom - 6, c.surface) +
    captionText.markup +
    `</svg>`
  );
}

async function main() {
  const { fixture, outDir } = parseArgs(process.argv.slice(2));

  let calendar;
  if (fixture) {
    const raw = JSON.parse(readFileSync(fixture, "utf8"));
    calendar = extractCalendar(raw);
  } else {
    const token = process.env.GITHUB_TOKEN;
    const owner = process.env.GITHUB_REPOSITORY_OWNER;
    if (!token || !owner) {
      throw new Error("GITHUB_TOKEN and GITHUB_REPOSITORY_OWNER are required");
    }
    calendar = await fetchCalendar(token, owner);
  }

  const daySvg = renderPitchSvg("day", calendar);
  const nightSvg = renderPitchSvg("night", calendar);

  const assetsDir = join(outDir, "assets");
  mkdirSync(assetsDir, { recursive: true });

  const dayPath = join(assetsDir, "pitch-day.svg");
  const nightPath = join(assetsDir, "pitch-night.svg");
  const dayTmp = join(assetsDir, `.pitch-day.svg.tmp-${process.pid}`);
  const nightTmp = join(assetsDir, `.pitch-night.svg.tmp-${process.pid}`);

  try {
    writeFileSync(dayTmp, daySvg, "utf8");
    writeFileSync(nightTmp, nightSvg, "utf8");
    renameSync(dayTmp, dayPath);
    renameSync(nightTmp, nightPath);
  } catch (err) {
    rmSync(dayTmp, { force: true });
    rmSync(nightTmp, { force: true });
    throw err;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
