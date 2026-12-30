import { describe, expect, test } from "bun:test";
import { runPrivacyChecks, type PrivacyProject } from "./check-privacy.ts";

function makeProject(overrides: Partial<PrivacyProject> = {}): PrivacyProject {
  return {
    slug: "alpha-widget",
    visibility: "public",
    links: { github: "https://github.com/example/alpha-widget" },
    repoFullName: "example/alpha-widget",
    ...overrides,
  };
}

function makeSitemap(slugs: readonly string[]): string {
  const urls = slugs
    .map((slug) => `  <url><loc>https://example.test/projects/${slug}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset>\n${urls}\n</urlset>`;
}

describe("runPrivacyChecks", () => {
  test("passes when projects, allowedSlugs, sitemap, and files are valid", () => {
    const projects: PrivacyProject[] = [
      makeProject({ slug: "alpha-widget" }),
      makeProject({
        slug: "beta-vault",
        visibility: "proprietary",
        links: { github: null },
        repoFullName: null,
        docs: { roadmap: ["Milestone 1"] },
      }),
    ];

    const problems = runPrivacyChecks({
      projects,
      allowedSlugs: ["alpha-widget", "beta-vault"],
      sitemap: makeSitemap(["alpha-widget", "beta-vault"]),
      files: [{ path: "src/index.ts", text: "export const ok = true;" }],
      hiddenNames: ["SecretCodenameXYZ"],
    });

    expect(problems).toEqual([]);
  });

  test("reports mismatches between project slugs and allowedSlugs", () => {
    const problems = runPrivacyChecks({
      projects: [makeProject({ slug: "alpha-widget" })],
      allowedSlugs: ["gamma-tool"],
      sitemap: makeSitemap(["alpha-widget"]),
      files: [],
      hiddenNames: [],
    });

    expect(problems).toContain('Project slug "alpha-widget" is not in allowedSlugs.');
    expect(problems).toContain('Allowed slug "gamma-tool" is missing from projects.');
  });

  test("reports duplicate slugs in projects and allowedSlugs", () => {
    const problems = runPrivacyChecks({
      projects: [
        makeProject({ slug: "alpha-widget" }),
        makeProject({ slug: "alpha-widget" }),
      ],
      allowedSlugs: ["alpha-widget", "alpha-widget"],
      sitemap: makeSitemap(["alpha-widget"]),
      files: [],
      hiddenNames: [],
    });

    expect(problems).toContain('Duplicate project slug: "alpha-widget".');
    expect(problems).toContain('Duplicate allowed slug: "alpha-widget".');
  });

  test("reports sitemap entries missing or extra relative to projects", () => {
    const problems = runPrivacyChecks({
      projects: [makeProject({ slug: "alpha-widget" })],
      allowedSlugs: ["alpha-widget"],
      sitemap: makeSitemap(["ghost-entry", "ghost-entry"]),
      files: [],
      hiddenNames: [],
    });

    expect(problems).toContain("Duplicate sitemap entry for /projects/ghost-entry.");
    expect(problems).toContain(
      "Sitemap contains /projects/ghost-entry, which is not in projects.",
    );
    expect(problems).toContain("Sitemap is missing /projects/alpha-widget.");
  });

  test("rejects invalid visibility values", () => {
    const problems = runPrivacyChecks({
      projects: [makeProject({ slug: "alpha-widget", visibility: "private" })],
      allowedSlugs: ["alpha-widget"],
      sitemap: makeSitemap(["alpha-widget"]),
      files: [],
      hiddenNames: [],
    });

    expect(problems).toContain(
      'Project "alpha-widget" has invalid visibility "private" (expected "public" or "proprietary").',
    );
  });

  test("requires proprietary projects to have links.github === null", () => {
    const problems = runPrivacyChecks({
      projects: [
        makeProject({
          slug: "beta-vault",
          visibility: "proprietary",
          links: { github: "https://github.com/example/beta-vault" },
          repoFullName: null,
        }),
      ],
      allowedSlugs: ["beta-vault"],
      sitemap: makeSitemap(["beta-vault"]),
      files: [],
      hiddenNames: [],
    });

    expect(problems).toContain(
      'Proprietary project "beta-vault" must have links.github === null.',
    );
  });

  test("requires proprietary projects to omit repoFullName", () => {
    const problems = runPrivacyChecks({
      projects: [
        makeProject({
          slug: "beta-vault",
          visibility: "proprietary",
          links: { github: null },
          repoFullName: "example/beta-vault",
        }),
      ],
      allowedSlugs: ["beta-vault"],
      sitemap: makeSitemap(["beta-vault"]),
      files: [],
      hiddenNames: [],
    });

    expect(problems).toContain(
      'Proprietary project "beta-vault" must not set repoFullName.',
    );
  });

  test("forbids architectureSteps, decisions, and quickstart on proprietary projects", () => {
    const problems = runPrivacyChecks({
      projects: [
        makeProject({
          slug: "beta-vault",
          visibility: "proprietary",
          links: { github: null },
          repoFullName: undefined,
          docs: {
            architectureSteps: [{ title: "Step", detail: "Detail" }],
            decisions: [{ title: "Decision", rationale: "Rationale" }],
            quickstart: ["bun run start"],
          },
        }),
      ],
      allowedSlugs: ["beta-vault"],
      sitemap: makeSitemap(["beta-vault"]),
      files: [],
      hiddenNames: [],
    });

    expect(problems).toContain(
      'Proprietary project "beta-vault" must not have docs.architectureSteps.',
    );
    expect(problems).toContain(
      'Proprietary project "beta-vault" must not have docs.decisions.',
    );
    expect(problems).toContain(
      'Proprietary project "beta-vault" must not have docs.quickstart.',
    );
  });

  test("detects hidden names case-insensitively and never prints the hidden name", () => {
    const secret = "SecretCodenameXYZ";
    const problems = runPrivacyChecks({
      projects: [makeProject({ slug: "alpha-widget" })],
      allowedSlugs: ["alpha-widget"],
      sitemap: makeSitemap(["alpha-widget"]),
      files: [
        { path: "src/clean.ts", text: "export const value = 42;" },
        { path: "docs/leak.md", text: "Mentions secretcodenamexyz in prose." },
      ],
      hiddenNames: [secret],
    });

    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("docs/leak.md");
    expect(problems[0]).toContain("a hidden name");
    expect(problems[0].toLowerCase()).not.toContain(secret.toLowerCase());
  });
});
