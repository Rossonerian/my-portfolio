import { projects } from "../src/data/projects.ts";

const CONCURRENCY = 3;
const TIMEOUT_MS = 10_000;
const MAX_RETRIES = 2;
const USER_AGENT = "portfolio-source-link-checker/1.0";

type CheckOutcome = "pass" | "dead" | "temp";

interface LinkResult {
  readonly slug: string;
  readonly url: string;
  readonly outcome: CheckOutcome;
  readonly detail: string;
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status < 600);
}

function isAllowedGithubUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" && parsed.hostname === "github.com";
  } catch {
    return false;
  }
}

function isAllowedRedirectLocation(location: string | null, baseUrl: string): boolean {
  if (!location) return false;
  try {
    const resolved = new URL(location, baseUrl);
    const onGithub =
      resolved.hostname === "github.com" ||
      resolved.hostname.endsWith(".github.com");
    const isLogin = resolved.pathname.startsWith("/login");
    return resolved.protocol === "https:" && onGithub && !isLogin;
  } catch {
    return false;
  }
}

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function checkSourceLink(slug: string, url: string): Promise<LinkResult> {
  if (!isAllowedGithubUrl(url)) {
    return {
      slug,
      url,
      outcome: "dead",
      detail: "URL must use https://github.com",
    };
  }

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const res = await fetch(url, {
        method: "GET",
        redirect: "manual",
        credentials: "omit",
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          "User-Agent": USER_AGENT,
        },
      });

      // Only the status matters, so do not download the page.
      await res.body?.cancel();

      if (res.status === 200) {
        return { slug, url, outcome: "pass", detail: "200 OK" };
      }

      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get("location");
        if (isAllowedRedirectLocation(location, url)) {
          return {
            slug,
            url,
            outcome: "pass",
            detail: `${res.status} -> ${location}`,
          };
        }
        return {
          slug,
          url,
          outcome: "dead",
          detail: `Disallowed redirect ${res.status} -> ${location ?? "(missing Location)"}`,
        };
      }

      if (isRetryableStatus(res.status)) {
        if (attempt < MAX_RETRIES) {
          await sleep(500 * (attempt + 1));
          continue;
        }
        return {
          slug,
          url,
          outcome: "temp",
          detail: `HTTP ${res.status} after ${MAX_RETRIES + 1} attempts`,
        };
      }

      return {
        slug,
        url,
        outcome: "dead",
        detail: `HTTP ${res.status}`,
      };
    } catch (error) {
      if (attempt < MAX_RETRIES) {
        await sleep(500 * (attempt + 1));
        continue;
      }
      const message = error instanceof Error ? error.message : String(error);
      return {
        slug,
        url,
        outcome: "temp",
        detail: `Request failed: ${message}`,
      };
    }
  }

  return {
    slug,
    url,
    outcome: "temp",
    detail: "Exhausted retries",
  };
}

async function main(): Promise<void> {
  const targets = projects
    .filter((project) => project.links.github !== null)
    .map((project) => ({
      slug: project.slug,
      url: project.links.github as string,
    }));

  const results: LinkResult[] = new Array(targets.length);
  let nextIndex = 0;

  const worker = async (): Promise<void> => {
    while (true) {
      const idx = nextIndex;
      nextIndex += 1;
      if (idx >= targets.length) return;
      const target = targets[idx];
      results[idx] = await checkSourceLink(target.slug, target.url);
    }
  };

  const workerCount = Math.min(CONCURRENCY, targets.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  let deadCount = 0;
  let tempCount = 0;

  for (const result of results) {
    const label =
      result.outcome === "pass"
        ? "PASS"
        : result.outcome === "dead"
          ? "DEAD"
          : "TEMP";
    console.log(`[${label}] ${result.slug}: ${result.url} (${result.detail})`);
    if (result.outcome === "dead") deadCount += 1;
    if (result.outcome === "temp") tempCount += 1;
  }

  if (deadCount > 0) {
    process.exit(1);
  }
  if (tempCount > 0) {
    process.exit(2);
  }
}

if (import.meta.main) {
  main().catch((error) => {
    console.error("Source link check failed:", error);
    process.exit(2);
  });
}
