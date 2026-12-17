#!/usr/bin/env bun
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

interface GitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  fork: boolean;
  archived: boolean;
  private: boolean;
  size: number;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  license?: { spdx_id?: string | null } | null;
  pushed_at: string;
  updated_at: string;
  default_branch: string;
}

interface DiscoveryState {
  schemaVersion: number;
  username: string;
  orgs?: string[];
  lastRunAt: string | null;
  repos: Record<
    string,
    {
      pushedAt: string;
      latestTag: string | null;
      status: "tracked-in-portfolio" | "proposed" | "ignored";
    }
  >;
}

interface ProposalEntry {
  kind: "new-repository" | "meaningful-update";
  repoFullName: string;
  relevanceScore: number;
  relevanceSignals: string[];
  proposedProject: {
    slug: string;
    title: string;
    tagline: string;
    description: string;
    stack: string[];
    links: {
      live: string | null;
      github: string;
    };
    visibility: "public";
    status: "active" | "shipped" | "prototype";
    license?: string;
    repoFullName: string;
    featured: false;
  };
  evidence: {
    stars: number;
    forks: number;
    pushedAt: string;
    latestReleaseTag: string | null;
    topics: string[];
    readmeExcerpt: string;
  };
  missingFields: string[];
  approvalChecklist: string[];
}

const EXCLUDED_REPO_PATTERNS = [
  /^Rossonerian$/i,
  /^my-portfolio$/i,
  /^homebrew-/i,
  /^\.github$/i,
  /\.github\.io$/i,
  /^Trial$/i,
  /^Calcify$/i,
  /^MATRAI$/i,
];

const RELEVANCE_KEYWORDS = [
  "ai",
  "agent",
  "llm",
  "mcp",
  "rust",
  "swift",
  "kotlin",
  "fastapi",
  "typescript",
  "next",
  "cli",
  "tui",
  "desktop",
  "android",
  "macos",
  "infra",
  "orchestration",
];

function parseArgs(argv: string[]) {
  let dryRun = false;
  let minSizeKb = 20;
  let outputDir = resolve(
    process.cwd(),
    "automation/github-discovery/proposals",
  );

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--min-size-kb" && argv[i + 1]) {
      const parsed = Number.parseInt(argv[i + 1], 10);
      if (!Number.isNaN(parsed) && parsed >= 0) minSizeKb = parsed;
      i += 1;
    } else if (arg === "--output-dir" && argv[i + 1]) {
      outputDir = resolve(process.cwd(), argv[i + 1]);
      i += 1;
    }
  }

  return { dryRun, minSizeKb, outputDir };
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractRegisteredProjects(projectsFilePath: string): {
  slugs: Set<string>;
  repoFullNames: Set<string>;
} {
  const source = readFileSync(projectsFilePath, "utf8");
  const slugs = new Set<string>();
  const repoFullNames = new Set<string>();

  for (const match of source.matchAll(/slug:\s*"([^"]+)"/g)) {
    slugs.add(match[1].toLowerCase());
  }
  for (const match of source.matchAll(/repoFullName:\s*"([^"]+)"/g)) {
    repoFullNames.add(match[1].toLowerCase());
  }
  for (const match of source.matchAll(
    /github:\s*"https:\/\/github\.com\/([^"/]+\/[^"/]+)"/g,
  )) {
    repoFullNames.add(match[1].toLowerCase());
  }

  return { slugs, repoFullNames };
}

async function githubFetch<T>(url: string, token?: string): Promise<T | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "rossonerian-portfolio-discovery",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, { headers });
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return (await res.json()) as T;
}

async function fetchReadmeText(
  fullName: string,
  token?: string,
): Promise<string> {
  const payload = await githubFetch<{ content?: string; encoding?: string }>(
    `https://api.github.com/repos/${fullName}/readme`,
    token,
  );
  if (!payload?.content) return "";
  if (payload.encoding === "base64") {
    return Buffer.from(payload.content, "base64").toString("utf8");
  }
  return payload.content;
}

function summarizeReadme(readme: string): string {
  const lines = readme
    .split("\n")
    .map((line) => line.trim())
    .filter(
      (line) =>
        line.length > 0 &&
        !line.startsWith("#") &&
        !line.startsWith("[![") &&
        !line.startsWith("![") &&
        !line.startsWith("---"),
    );
  const firstParagraph = lines.slice(0, 3).join(" ").replace(/\s+/g, " ");
  return firstParagraph.slice(0, 260);
}

function computeRelevance(
  repo: GitHubRepo,
  languages: string[],
  readme: string,
): { score: number; signals: string[] } {
  const haystack = [
    repo.name,
    repo.description ?? "",
    ...(repo.topics ?? []),
    ...languages,
    readme.slice(0, 1500),
  ]
    .join(" ")
    .toLowerCase();

  const signals = RELEVANCE_KEYWORDS.filter((kw) => haystack.includes(kw));
  let score = signals.length * 10;
  if (repo.description) score += 10;
  if (readme.length >= 600) score += 15;
  if (repo.homepage) score += 10;
  if (repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION") {
    score += 5;
  }

  return { score, signals };
}

function parseOrgsEnv(raw: string | undefined): string[] {
  if (raw === undefined) return ["Ruud-en-Blauw"];
  return raw
    .split(",")
    .map((org) => org.trim())
    .filter((org) => org.length > 0 && org.toLowerCase() !== "none");
}

async function main(): Promise<void> {
  const { dryRun, minSizeKb, outputDir } = parseArgs(process.argv.slice(2));
  const username = process.env.GITHUB_USERNAME || "Rossonerian";
  const orgs = parseOrgsEnv(process.env.GITHUB_ORGS);
  const token = process.env.GITHUB_TOKEN;

  const projectsFile = resolve(process.cwd(), "src/data/projects.ts");
  const stateFile = resolve(
    process.cwd(),
    "automation/github-discovery/state.json",
  );

  const registered = extractRegisteredProjects(projectsFile);
  const prevState: DiscoveryState = existsSync(stateFile)
    ? (JSON.parse(readFileSync(stateFile, "utf8")) as DiscoveryState)
    : { schemaVersion: 1, username, orgs, lastRunAt: null, repos: {} };

  const userRepos = await githubFetch<GitHubRepo[]>(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=public&per_page=100&sort=updated`,
    token,
  );

  if (!userRepos) {
    throw new Error(`Could not fetch repositories for ${username}`);
  }

  const repoMap = new Map<string, GitHubRepo>();
  for (const repo of userRepos) {
    repoMap.set(repo.full_name.toLowerCase(), repo);
  }

  for (const org of orgs) {
    const orgRepos = await githubFetch<GitHubRepo[]>(
      `https://api.github.com/orgs/${encodeURIComponent(org)}/repos?type=public&per_page=100&sort=updated`,
      token,
    );
    if (!orgRepos) {
      console.warn(`Warning: could not fetch public repositories for org ${org}`);
      continue;
    }
    for (const repo of orgRepos) {
      repoMap.set(repo.full_name.toLowerCase(), repo);
    }
  }

  const repos = Array.from(repoMap.values());

  const proposals: ProposalEntry[] = [];
  const skipped: { repo: string; reason: string }[] = [];
  const nextStateRepos: DiscoveryState["repos"] = { ...prevState.repos };

  for (const repo of repos) {
    if (repo.private) {
      skipped.push({ repo: repo.full_name, reason: "private repository" });
      continue;
    }
    if (repo.fork) {
      skipped.push({ repo: repo.full_name, reason: "fork" });
      continue;
    }
    if (repo.archived) {
      skipped.push({ repo: repo.full_name, reason: "archived" });
      continue;
    }
    if (EXCLUDED_REPO_PATTERNS.some((pattern) => pattern.test(repo.name))) {
      skipped.push({
        repo: repo.full_name,
        reason: "excluded meta/profile/tap repository",
      });
      continue;
    }
    if (repo.size < minSizeKb) {
      skipped.push({
        repo: repo.full_name,
        reason: `trivial size (${repo.size} KB < ${minSizeKb} KB)`,
      });
      continue;
    }

    const fullNameLower = repo.full_name.toLowerCase();
    const slug = slugify(repo.name);
    const isRegistered =
      registered.repoFullNames.has(fullNameLower) || registered.slugs.has(slug);
    const prevRecord = prevState.repos[repo.full_name];

    const readme = await fetchReadmeText(repo.full_name, token);
    if (readme.trim().length < 200) {
      skipped.push({
        repo: repo.full_name,
        reason: "missing or minimal README (< 200 chars)",
      });
      continue;
    }

    const latestRelease = await githubFetch<{ tag_name?: string }>(
      `https://api.github.com/repos/${repo.full_name}/releases/latest`,
      token,
    );
    const latestTag = latestRelease?.tag_name ?? null;

    const pushedChanged = prevRecord
      ? repo.pushed_at > prevRecord.pushedAt
      : false;
    const tagChanged = prevRecord
      ? latestTag !== null && latestTag !== prevRecord.latestTag
      : false;

    if (isRegistered) {
      nextStateRepos[repo.full_name] = {
        pushedAt: repo.pushed_at,
        latestTag,
        status: "tracked-in-portfolio",
      };

      if (!pushedChanged && !tagChanged) {
        skipped.push({
          repo: repo.full_name,
          reason: "already tracked with no new updates since last baseline",
        });
        continue;
      }
    }

    const langsPayload = await githubFetch<Record<string, number>>(
      `https://api.github.com/repos/${repo.full_name}/languages`,
      token,
    );
    const languages = langsPayload ? Object.keys(langsPayload).slice(0, 6) : [];
    const { score, signals } = computeRelevance(repo, languages, readme);

    if (!isRegistered && score < 20) {
      skipped.push({
        repo: repo.full_name,
        reason: `low portfolio relevance score (${score})`,
      });
      continue;
    }

    const missingFields = [
      "role",
      "contribution",
      "problem",
      "approach",
      "decisions",
      "screenshots",
      "visibilityApproval",
    ];
    if (!repo.description) missingFields.unshift("tagline", "description");

    const excerpt = summarizeReadme(readme);
    const license =
      repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION"
        ? repo.license.spdx_id
        : undefined;

    proposals.push({
      kind: isRegistered ? "meaningful-update" : "new-repository",
      repoFullName: repo.full_name,
      relevanceScore: score,
      relevanceSignals: signals,
      proposedProject: {
        slug,
        title: repo.name,
        tagline:
          repo.description ??
          `TODO: Add concise tagline for ${repo.name} (missing from GitHub description).`,
        description:
          repo.description ??
          excerpt ??
          `TODO: Add verified description for ${repo.name}.`,
        stack: languages.length > 0 ? languages : repo.language ? [repo.language] : [],
        links: {
          live: repo.homepage && repo.homepage.trim() ? repo.homepage.trim() : null,
          github: repo.html_url,
        },
        visibility: "public",
        status: latestTag ? "shipped" : "active",
        ...(license ? { license } : {}),
        repoFullName: repo.full_name,
        featured: false,
      },
      evidence: {
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        pushedAt: repo.pushed_at,
        latestReleaseTag: latestTag,
        topics: repo.topics ?? [],
        readmeExcerpt: excerpt,
      },
      missingFields,
      approvalChecklist: [
        `[ ] Confirm ${repo.full_name} should be publicly featured or listed`,
        "[ ] Fill verified personal role, contribution, problem, and architecture decisions",
        "[ ] Capture real screenshots into public/screenshots/ if featuring",
        "[ ] Copy approved entry into src/data/projects.ts manually",
      ],
    });

    if (!isRegistered) {
      nextStateRepos[repo.full_name] = {
        pushedAt: repo.pushed_at,
        latestTag,
        status: "proposed",
      };
    }
  }

  const summaryLines = [
    `# GitHub Project Discovery Proposal`,
    "",
    `- **Account:** \`${username}\``,
    `- **Organizations:** ${orgs.length > 0 ? orgs.map((org) => `\`${org}\``).join(", ") : "None"}`,
    `- **Scanned public repos:** ${repos.length}`,
    `- **Proposals generated:** ${proposals.length}`,
    `- **Skipped / already up-to-date:** ${skipped.length}`,
    "",
    "> **Review gate:** Discovery never edits `src/data/projects.ts` or publishes automatically. Review missing fields and approve visibility before adding any entry.",
    "",
  ];

  if (proposals.length === 0) {
    summaryLines.push(
      "No new repositories or meaningful updates require portfolio proposals.",
    );
  } else {
    summaryLines.push("## Candidate Proposals", "");
    for (const p of proposals) {
      summaryLines.push(
        `### ${p.proposedProject.title} (\`${p.kind}\`)`,
        `- **Repository:** ${p.repoFullName}`,
        `- **Detected Stack:** ${p.proposedProject.stack.join(", ") || "None detected"}`,
        `- **Relevance Signals (${p.relevanceScore}):** ${p.relevanceSignals.join(", ") || "None"}`,
        `- **Missing Info (do not invent):** ${p.missingFields.join(", ")}`,
        `- **Latest Push:** ${p.evidence.pushedAt}${p.evidence.latestReleaseTag ? ` (Release \`${p.evidence.latestReleaseTag}\`)` : ""}`,
        "",
      );
    }
  }

  if (dryRun) {
    console.log(summaryLines.join("\n"));
    console.log(
      `\n[dry-run] Skipped ${skipped.length} repos; no files written.`,
    );
    return;
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, "PROPOSAL_SUMMARY.md"),
    `${summaryLines.join("\n")}\n`,
    "utf8",
  );

  for (const proposal of proposals) {
    writeFileSync(
      join(outputDir, `${proposal.proposedProject.slug}.proposal.json`),
      `${JSON.stringify(proposal, null, 2)}\n`,
      "utf8",
    );
  }

  const nextState: DiscoveryState = {
    schemaVersion: 1,
    username,
    orgs,
    lastRunAt: new Date().toISOString(),
    repos: nextStateRepos,
  };
  writeFileSync(stateFile, `${JSON.stringify(nextState, null, 2)}\n`, "utf8");

  console.log(
    `Discovery complete: ${proposals.length} proposal(s) written to ${outputDir}.`,
  );
}

main().catch((error) => {
  console.error("GitHub discovery failed:", error);
  process.exit(1);
});
