import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import visibleSlugs from "../scripts/visible-slugs.json";
import { siteConfig } from "../src/data/site";
import { profileFiles } from "./generate";

const files = profileFiles();
const svgEntries = Object.entries(files).filter(([path]) => path.endsWith(".svg"));

describe("github-profile SVGs", () => {
  test.each(svgEntries)("%s is self-contained and respects reduced motion", (_path, svg) => {
    expect(svg).not.toMatch(/<script|<image|@import|url\(\s*["']?https?:|href="https?:/i);
    expect(svg).toContain('shape-rendering="crispEdges"');
    expect(svg).toContain("prefers-reduced-motion: reduce");
  });

  test("generated files on disk equal profileFiles()", () => {
    for (const [relPath, content] of Object.entries(files)) {
      const onDisk = readFileSync(join(import.meta.dir, relPath), "utf8");
      expect(onDisk, relPath).toBe(content);
    }
  });
});

describe("github-profile README", () => {
  const readme = files["README.md"] ?? "";

  test("uses siteConfig.url, only visible slugs, and no gitskins", () => {
    expect(readme).toContain(siteConfig.url);
    expect(readme).not.toMatch(/gitskins/i);

    const slugMatches = [...readme.matchAll(/\/projects\/([a-z0-9-]+)/g)];
    expect(slugMatches.length).toBeGreaterThanOrEqual(5);
    const allowed = new Set<string>(visibleSlugs);
    for (const match of slugMatches) {
      expect(allowed.has(match[1]!)).toBe(true);
    }
  });
});

describe("generate-pitch.mjs", () => {
  const scriptPath = join(import.meta.dir, "generate-pitch.mjs");

  test("writes pitch SVGs from fixture with right total and does not touch assets/", () => {
    const dir = mkdtempSync(join(tmpdir(), "pitch-fixture-"));
    try {
      const fixturePath = join(dir, "fixture.json");
      const fixture = {
        data: {
          user: {
            contributionsCollection: {
              contributionCalendar: {
                totalContributions: 42,
                weeks: [
                  {
                    contributionDays: [
                      { contributionCount: 0, date: "2026-12-20" },
                      { contributionCount: 3, date: "2026-12-21" },
                      { contributionCount: 1, date: "2026-12-22" },
                    ],
                  },
                  {
                    contributionDays: [
                      { contributionCount: 5, date: "2026-12-27" },
                      { contributionCount: 2, date: "2026-12-28" },
                      { contributionCount: 4, date: "2026-12-29" },
                    ],
                  },
                ],
              },
            },
          },
        },
      };
      writeFileSync(fixturePath, JSON.stringify(fixture), "utf8");

      const beforeDay = readFileSync(join(import.meta.dir, "assets/pitch-day.svg"), "utf8");
      const beforeNight = readFileSync(join(import.meta.dir, "assets/pitch-night.svg"), "utf8");

      const proc = Bun.spawnSync(["node", scriptPath, "--fixture", fixturePath, "--out", dir]);
      expect(proc.exitCode).toBe(0);

      for (const name of ["pitch-day.svg", "pitch-night.svg"]) {
        const svg = readFileSync(join(dir, "assets", name), "utf8");
        expect(svg).toContain("42 contributions in the last year");
        expect(svg).toContain("prefers-reduced-motion: reduce");
        expect(svg).toContain('shape-rendering="crispEdges"');
        expect(svg).not.toMatch(/<script|<image|@import|url\(\s*["']?https?:|href="https?:/i);
      }

      expect(readFileSync(join(import.meta.dir, "assets/pitch-day.svg"), "utf8")).toBe(beforeDay);
      expect(readFileSync(join(import.meta.dir, "assets/pitch-night.svg"), "utf8")).toBe(beforeNight);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("exits non-zero on a bad fixture", () => {
    const dir = mkdtempSync(join(tmpdir(), "pitch-bad-"));
    try {
      const badFixturePath = join(dir, "bad.json");
      writeFileSync(
        badFixturePath,
        JSON.stringify({
          totalContributions: -5,
          weeks: [{ contributionDays: [{ contributionCount: 1, date: "invalid" }] }],
        }),
        "utf8",
      );

      const proc = Bun.spawnSync(["node", scriptPath, "--fixture", badFixturePath, "--out", dir]);
      expect(proc.exitCode).not.toBe(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
