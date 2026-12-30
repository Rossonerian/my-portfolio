import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { CREATURES } from "../src/art/creatures";
import { measurePixelText, pixelText } from "../src/art/pixel-text";
import { frameToMarkup } from "../src/art/render-svg";
import { stadiumScene } from "../src/art/stadium-scene";
import { profile } from "../src/data/profile";
import { selectedWorkProjects } from "../src/data/projects";
import { siteConfig } from "../src/data/site";
import { technologyRows } from "../src/data/technologies";
import type { Project } from "../src/data/types";

type Theme = "day" | "night";

const THEMES: readonly Theme[] = ["day", "night"];

const THEME_TOKENS = {
  day: {
    surface: "#fffaf0",
    surfaceSubtle: "#ebe1c6",
    border: "#181425",
    shadow: "#181425",
    text: "#181425",
    muted: "#4f4a5e",
    grass: "#63c74d",
    grassAlt: "#57b844",
    line: "#fffaf0",
    silhouette: "#181425",
    tags: {
      "In play": { bg: "#23643d", fg: "#fffaf0" },
      Shipped: { bg: "#a33b12", fg: "#fffaf0" },
      Sealed: { bg: "#3a4466", fg: "#fffaf0" },
    },
  },
  night: {
    surface: "#262b44",
    surfaceSubtle: "#202338",
    border: "#5a6988",
    shadow: "#181425",
    text: "#f4f1e8",
    muted: "#b4bdd0",
    grass: "#265c42",
    grassAlt: "#2c6a4c",
    line: "#a9c4b0",
    silhouette: "#5a6988",
    tags: {
      "In play": { bg: "#63c74d", fg: "#181425" },
      Shipped: { bg: "#feae34", fg: "#181425" },
      Sealed: { bg: "#5a6988", fg: "#fffaf0" },
    },
  },
} as const;

const CARD_SUMMARIES: Record<string, string> = {
  "agent-office": "Pixel office for AI coding agents",
  pearl: "Native Mac assistant, kept local",
  karmi: "AI assistant with clear limits",
  paisaproof: "Checks financial claims",
  glassmail: "Local-first Android email",
};

const CARD_TITLES: Record<string, string> = {
  "agent-office": "Agent Office",
};

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function rect(x: number, y: number, w: number, h: number, fill: string, extra = ""): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`;
}

function wrapPixelText(text: string, maxWidth: number, scale = 1): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measurePixelText(candidate, scale) <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function projectStatusTag(project: Project): "In play" | "Shipped" | "Sealed" {
  if (project.visibility === "proprietary") return "Sealed";
  if (project.status === "active") return "In play";
  return "Shipped";
}

function renderBanner(theme: Theme): string {
  const base = stadiumScene({ theme, cast: true });
  const c = THEME_TOKENS[theme];
  // Left 45% of 384 is 172.8px; panel x=8, w=160 ends at 168px.
  const px = 8;
  const py = 14;
  const pw = 160;
  const ph = 56;
  const name = pixelText(profile.name, {
    x: px + 9,
    y: py + 9,
    scale: 2,
    fill: c.text,
  });
  const sub = pixelText("AI systems, dev tools, apps", {
    x: px + 9,
    y: py + 34,
    scale: 1,
    fill: c.muted,
  });
  const panel =
    rect(px + 3, py + 3, pw, ph, c.shadow) +
    rect(px, py, pw, ph, c.border) +
    rect(px + 3, py + 3, pw - 6, ph - 6, c.surface) +
    name.markup +
    sub.markup;

  return base.replace("</svg>", `${panel}</svg>`);
}

function renderProjectCard(project: Project, theme: Theme): string {
  const W = 384;
  const H = 112;
  const c = THEME_TOKENS[theme];
  const id = `card-${project.slug}-${theme}-`;
  const sprite = CREATURES[project.slug as keyof typeof CREATURES];
  if (!sprite) {
    throw new Error(`Missing creature sprite for ${project.slug}`);
  }

  const tag = projectStatusTag(project);
  const tagStyle = c.tags[tag];
  const titleText = CARD_TITLES[project.slug] ?? project.title;
  const summaryText = CARD_SUMMARIES[project.slug] ?? project.tagline;
  const isProprietary = project.visibility === "proprietary";

  const solidOption = isProprietary ? { solid: c.silhouette } : {};
  const frame0 = frameToMarkup(sprite.frames[0]!, solidOption);
  const frame1 = frameToMarkup(sprite.frames[1] ?? sprite.frames[0]!, solidOption);

  const creatureBox =
    rect(12, 14, 78, 78, c.border) +
    rect(14, 16, 74, 74, c.surfaceSubtle) +
    `<g transform="translate(15 17) scale(3)">` +
    `<g class="${id}a">${frame0}</g>` +
    `<g class="${id}b" opacity="0">${frame1}</g>` +
    `</g>`;

  const tagLabel = pixelText(tag, { x: 0, y: 0, scale: 1, fill: tagStyle.fg });
  const tagW = tagLabel.width + 10;
  const tagX = W - 16 - tagW;
  const tagY = 15;
  const tagBox =
    rect(tagX, tagY, tagW, 15, tagStyle.bg) +
    pixelText(tag, { x: tagX + 5, y: tagY + 4, scale: 1, fill: tagStyle.fg }).markup;

  const title = pixelText(titleText, { x: 104, y: 15, scale: 2, fill: c.text });
  const lines = wrapPixelText(summaryText, 262, 2);
  const summaryMarkup = lines
    .map((line, i) =>
      pixelText(line, { x: 104, y: 44 + i * 22, scale: 2, fill: c.muted }).markup,
    )
    .join("");

  const css = `<style>
.${id}a{animation:${id}first 1.6s steps(1) infinite}
.${id}b{opacity:0;animation:${id}second 1.6s steps(1) infinite}
@keyframes ${id}first{0%{opacity:1}50%{opacity:0}}
@keyframes ${id}second{0%{opacity:0}50%{opacity:1}}
@media (prefers-reduced-motion: reduce){.${id}a,.${id}b{animation:none!important}}
</style>`;

  const label = escapeXml(`${titleText} — ${summaryText} (${tag})`);

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" shape-rendering="crispEdges" role="img" aria-label="${label}">` +
    css +
    rect(3, 3, W - 6, H - 6, c.shadow) +
    rect(0, 0, W - 6, H - 6, c.border) +
    rect(3, 3, W - 12, H - 12, c.surface) +
    creatureBox +
    title.markup +
    tagBox +
    summaryMarkup +
    `</svg>`
  );
}

function renderEmptyPitch(theme: Theme): string {
  const W = 384;
  const H = 112;
  const c = THEME_TOKENS[theme];
  const stripes = 12;
  const stripeW = Math.floor((W - 12) / stripes);
  let turf = "";
  for (let i = 0; i < stripes; i += 1) {
    turf += rect(
      6 + i * stripeW,
      6,
      i === stripes - 1 ? W - 12 - i * stripeW : stripeW,
      H - 12,
      i % 2 === 0 ? c.grass : c.grassAlt,
    );
  }

  const markings =
    rect(12, 12, W - 24, 1, c.line, ' opacity="0.7"') +
    rect(12, H - 13, W - 24, 1, c.line, ' opacity="0.7"') +
    rect(12, 12, 1, H - 24, c.line, ' opacity="0.7"') +
    rect(W - 13, 12, 1, H - 24, c.line, ' opacity="0.7"') +
    rect(W / 2, 12, 1, H - 24, c.line, ' opacity="0.7"');

  const msg = "Contributions load daily";
  const msgWidth = measurePixelText(msg, 1);
  const boxW = msgWidth + 20;
  const boxH = 23;
  const boxX = Math.round((W - boxW) / 2);
  const boxY = Math.round((H - boxH) / 2);
  const banner =
    rect(boxX + 2, boxY + 2, boxW, boxH, c.shadow) +
    rect(boxX, boxY, boxW, boxH, c.border) +
    rect(boxX + 2, boxY + 2, boxW - 4, boxH - 4, c.surface) +
    pixelText(msg, { x: boxX + 10, y: boxY + 7, scale: 1, fill: c.text }).markup;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" shape-rendering="crispEdges" role="img" aria-label="Contribution pitch — Contributions load daily">` +
    `<style>@media (prefers-reduced-motion: reduce){*{animation:none!important}}</style>` +
    rect(0, 0, W, H, c.border) +
    rect(3, 3, W - 6, H - 6, c.grass) +
    turf +
    markings +
    banner +
    `</svg>`
  );
}

function renderReadme(featured: readonly Project[]): string {
  const pictureCard = (project: Project): string => {
    const title = CARD_TITLES[project.slug] ?? project.title;
    const summary = CARD_SUMMARIES[project.slug] ?? project.tagline;
    const tag = projectStatusTag(project);
    const alt = escapeXml(`${title} — ${summary} (${tag})`);
    const href = `${siteConfig.url}/projects/${project.slug}`;
    return (
      `<a href="${href}">` +
      `<picture>` +
      `<source media="(prefers-color-scheme: dark)" srcset="assets/card-${project.slug}-night.svg">` +
      `<img alt="${alt}" src="assets/card-${project.slug}-day.svg" width="49%">` +
      `</picture>` +
      `</a>`
    );
  };

  const cardRows: string[] = [];
  for (let i = 0; i < featured.length; i += 2) {
    const pair = featured.slice(i, i + 2).map(pictureCard).join(" ");
    cardRows.push(`<p>\n${pair}\n</p>`);
  }

  const projectList = featured
    .map((project) => {
      const title = CARD_TITLES[project.slug] ?? project.title;
      const summary = CARD_SUMMARIES[project.slug] ?? project.tagline;
      const tag = projectStatusTag(project);
      return `- [${title}](${siteConfig.url}/projects/${project.slug}) (${tag}) — ${summary}`;
    })
    .join("\n");

  const rowTools = (label: string) =>
    technologyRows
      .find((row) => row.label === label)
      ?.items.map((item) => item.name)
      .join(", ") ?? "";

  const attackTools = rowTools("AI Systems & Orchestration");
  const midfieldTools = rowTools("Backend & Infrastructure");
  const defenceTools = [
    rowTools("Native Desktop & Mobile"),
    rowTools("Frontend & Web"),
  ]
    .filter(Boolean)
    .join(", ");

  return `<a href="${siteConfig.url}">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-night.svg">
    <img alt="Pixel art football stadium banner for ${escapeXml(profile.name)} — AI systems, dev tools, apps" src="assets/banner-day.svg" width="100%">
  </picture>
</a>

**${profile.role}**

${profile.bio}

## Selected work · Starting XI

${cardRows.join("\n\n")}

${projectList}

## Strengths · Formation

| Line | Focus | Tools |
|---|---|---|
| Attack | AI systems | ${attackTools} |
| Midfield | Backend & infrastructure | ${midfieldTools} |
| Defence | Native apps & web | ${defenceTools} |

## Contributions · Match record

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/pitch-night.svg">
  <img alt="Last year of GitHub contributions drawn as a football pitch" src="assets/pitch-day.svg" width="100%">
</picture>

## Contact

- Portfolio: [${siteConfig.url.replace("https://", "")}](${siteConfig.url})
- LinkedIn: [Hardhik Bhatia](${profile.linkedin})
- Write to me: [contact page](${siteConfig.url}/contact)
`;
}

export function profileFiles(): Record<string, string> {
  const files: Record<string, string> = {};
  const featured = selectedWorkProjects;

  for (const theme of THEMES) {
    files[`assets/banner-${theme}.svg`] = renderBanner(theme);
    files[`assets/pitch-${theme}.svg`] = renderEmptyPitch(theme);
    for (const project of featured) {
      files[`assets/card-${project.slug}-${theme}.svg`] = renderProjectCard(
        project,
        theme,
      );
    }
  }

  files["README.md"] = renderReadme(featured);
  return files;
}

if (import.meta.main) {
  const outRoot = import.meta.dir;
  for (const [relPath, content] of Object.entries(profileFiles())) {
    const absPath = join(outRoot, relPath);
    mkdirSync(dirname(absPath), { recursive: true });
    writeFileSync(absPath, content);
    console.log(`${relPath} ${content.length} bytes`);
  }
}
