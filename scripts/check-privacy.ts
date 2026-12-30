import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { projects } from "../src/data/projects.ts";

export interface PrivacyProject {
  readonly slug: string;
  readonly visibility: string;
  readonly links: {
    readonly github: string | null;
  };
  readonly repoFullName?: string | null;
  readonly docs?: {
    readonly architectureSteps?: readonly unknown[];
    readonly decisions?: readonly unknown[];
    readonly quickstart?: readonly unknown[];
    readonly roadmap?: readonly unknown[];
  };
}

export interface PrivacyFile {
  readonly path: string;
  readonly text: string;
}

export interface PrivacyCheckInput {
  readonly projects: readonly PrivacyProject[];
  readonly allowedSlugs: readonly string[];
  readonly sitemap: string;
  readonly files: readonly PrivacyFile[];
  readonly hiddenNames: readonly string[];
}

const SCAN_DIRS = [
  "src",
  "public",
  "dist",
  "scripts",
  "automation",
  "docs",
  "api",
  "github-profile",
  ".github",
] as const;

const BINARY_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".ico",
  ".bmp",
  ".avif",
  ".woff",
  ".woff2",
  ".ttf",
  ".eot",
  ".otf",
  ".pdf",
  ".zip",
  ".gz",
  ".tar",
  ".7z",
  ".mp4",
  ".webm",
  ".mp3",
  ".wav",
  ".ogg",
  ".wasm",
  ".bin",
  ".exe",
  ".dll",
  ".so",
  ".dylib",
  ".ds_store",
]);

function extractSitemapSlugs(sitemap: string): {
  slugs: Set<string>;
  duplicates: string[];
} {
  const slugs = new Set<string>();
  const duplicates: string[] = [];
  const pattern = /\/projects\/([A-Za-z0-9._-]+)/g;
  for (const match of sitemap.matchAll(pattern)) {
    const slug = match[1];
    if (slugs.has(slug)) {
      duplicates.push(slug);
    } else {
      slugs.add(slug);
    }
  }
  return { slugs, duplicates };
}

export function runPrivacyChecks({
  projects: inputProjects,
  allowedSlugs,
  sitemap,
  files,
  hiddenNames,
}: PrivacyCheckInput): string[] {
  const problems: string[] = [];

  const projectSlugs = new Set<string>();
  for (const project of inputProjects) {
    if (projectSlugs.has(project.slug)) {
      problems.push(`Duplicate project slug: "${project.slug}".`);
    } else {
      projectSlugs.add(project.slug);
    }

    if (project.visibility !== "public" && project.visibility !== "proprietary") {
      problems.push(
        `Project "${project.slug}" has invalid visibility "${project.visibility}" (expected "public" or "proprietary").`,
      );
    }

    if (project.visibility === "proprietary") {
      if (project.links.github !== null) {
        problems.push(
          `Proprietary project "${project.slug}" must have links.github === null.`,
        );
      }
      if (project.repoFullName !== null && project.repoFullName !== undefined) {
        problems.push(
          `Proprietary project "${project.slug}" must not set repoFullName.`,
        );
      }
      if (project.docs?.architectureSteps !== undefined) {
        problems.push(
          `Proprietary project "${project.slug}" must not have docs.architectureSteps.`,
        );
      }
      if (project.docs?.decisions !== undefined) {
        problems.push(
          `Proprietary project "${project.slug}" must not have docs.decisions.`,
        );
      }
      if (project.docs?.quickstart !== undefined) {
        problems.push(
          `Proprietary project "${project.slug}" must not have docs.quickstart.`,
        );
      }
    }
  }

  const allowedSet = new Set<string>();
  for (const slug of allowedSlugs) {
    if (allowedSet.has(slug)) {
      problems.push(`Duplicate allowed slug: "${slug}".`);
    } else {
      allowedSet.add(slug);
    }
  }

  for (const slug of projectSlugs) {
    if (!allowedSet.has(slug)) {
      problems.push(`Project slug "${slug}" is not in allowedSlugs.`);
    }
  }
  for (const slug of allowedSet) {
    if (!projectSlugs.has(slug)) {
      problems.push(`Allowed slug "${slug}" is missing from projects.`);
    }
  }

  const { slugs: sitemapSlugs, duplicates: sitemapDuplicates } =
    extractSitemapSlugs(sitemap);
  for (const dup of sitemapDuplicates) {
    problems.push(`Duplicate sitemap entry for /projects/${dup}.`);
  }
  for (const slug of sitemapSlugs) {
    if (!projectSlugs.has(slug)) {
      problems.push(
        `Sitemap contains /projects/${slug}, which is not in projects.`,
      );
    }
  }
  for (const slug of projectSlugs) {
    if (!sitemapSlugs.has(slug)) {
      problems.push(`Sitemap is missing /projects/${slug}.`);
    }
  }

  const needles = hiddenNames
    .map((name) => name.trim().toLowerCase())
    .filter((name) => name.length > 0);

  if (needles.length > 0) {
    for (const file of files) {
      const lower = file.text.toLowerCase();
      if (needles.some((needle) => lower.includes(needle))) {
        problems.push(`File "${file.path}" contains a hidden name.`);
      }
    }
  }

  return problems;
}

function loadHiddenNames(root: string): string[] {
  const fromEnv = (process.env.HIDDEN_PROJECT_NAMES ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const localPath = join(root, ".hidden-projects.local");
  const fromFile: string[] = [];
  if (existsSync(localPath)) {
    const content = readFileSync(localPath, "utf8");
    for (const line of content.split("\n")) {
      const cleaned = line.replace(/#.*$/, "").trim();
      if (cleaned.length > 0) {
        fromFile.push(cleaned);
      }
    }
  }

  return Array.from(new Set([...fromEnv, ...fromFile]));
}

function readTextFileIfSafe(fullPath: string, root: string): PrivacyFile | null {
  const ext = extname(fullPath).toLowerCase();
  if (BINARY_EXTENSIONS.has(ext)) {
    return null;
  }
  let buf: Buffer;
  try {
    buf = readFileSync(fullPath);
  } catch {
    return null;
  }
  if (buf.includes(0)) {
    return null;
  }
  return {
    path: relative(root, fullPath).replace(/\\/g, "/"),
    text: buf.toString("utf8"),
  };
}

function collectTextFiles(root: string): PrivacyFile[] {
  const collected: PrivacyFile[] = [];

  const walk = (dir: string): void => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.name === "node_modules" || entry.name === ".git") {
        continue;
      }
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        const file = readTextFileIfSafe(fullPath, root);
        if (file) {
          collected.push(file);
        }
      }
    }
  };

  for (const dirName of SCAN_DIRS) {
    const dirPath = join(root, dirName);
    if (existsSync(dirPath)) {
      walk(dirPath);
    }
  }

  try {
    const rootEntries = readdirSync(root, { withFileTypes: true });
    for (const entry of rootEntries) {
      if (entry.isFile() && /\.(md|json|html)$/i.test(entry.name)) {
        const file = readTextFileIfSafe(join(root, entry.name), root);
        if (file) {
          collected.push(file);
        }
      }
    }
  } catch {
    // Root unreadable; ignore.
  }

  return collected;
}

if (import.meta.main) {
  const root = resolve(process.cwd());
  const requireDist = process.argv.includes("--require-dist");

  const allowedSlugs = JSON.parse(
    readFileSync(join(root, "scripts", "visible-slugs.json"), "utf8"),
  ) as string[];
  const sitemap = readFileSync(join(root, "public", "sitemap.xml"), "utf8");
  const hiddenNames = loadHiddenNames(root);

  if (hiddenNames.length === 0) {
    console.warn(
      "Warning: no hidden project names configured (set HIDDEN_PROJECT_NAMES or .hidden-projects.local).",
    );
  }

  const files = collectTextFiles(root);
  const problems = runPrivacyChecks({
    projects,
    allowedSlugs,
    sitemap,
    files,
    hiddenNames,
  });

  if (requireDist && !existsSync(join(root, "dist"))) {
    problems.push('Required build directory "dist" is missing (--require-dist).');
  }

  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`- ${problem}`);
    }
    process.exit(1);
  }

  console.log(
    `Privacy check passed (${projects.length} projects, ${files.length} files scanned).`,
  );
}
