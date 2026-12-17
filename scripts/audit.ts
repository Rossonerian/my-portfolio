import { spawn, type ChildProcess } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, type Page } from "@playwright/test";

const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const ROUTES = [
  { name: "home", path: "/" },
  { name: "projects", path: "/projects" },
  { name: "project-agent-office", path: "/projects/agent-office" },
  { name: "project-pearl", path: "/projects/pearl" },
  { name: "project-karmi", path: "/projects/karmi" },
  { name: "project-glassmail", path: "/projects/glassmail" },
  { name: "project-munshiji", path: "/projects/munshiji" },
  { name: "project-parakh", path: "/projects/parakh" },
  { name: "project-pandav-1", path: "/projects/pandav-1" },
  { name: "project-field-yield", path: "/projects/field-yield" },
  { name: "highlights", path: "/highlights" },
  { name: "blogs", path: "/blogs" },
  { name: "uses", path: "/uses" },
  { name: "contact", path: "/contact" },
  { name: "not-found", path: "/does-not-exist" },
] as const;

const VIEWPORTS = [375, 768, 1440] as const;
const THEMES = ["light", "dark"] as const;

async function waitForServer(url: string, timeoutMs = 15000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet.
    }
    await sleep(200);
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function setTheme(page: Page, theme: "light" | "dark"): Promise<void> {
  await page.addInitScript(
    `window.localStorage.setItem("theme", ${JSON.stringify(theme)});`,
  );
}

async function main(): Promise<void> {
  await mkdir(".verify", { recursive: true });

  const server: ChildProcess = spawn(
    "bun",
    [
      "run",
      "preview",
      "--",
      "--host",
      "127.0.0.1",
      "--port",
      String(PORT),
      "--strictPort",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );

  const failures: string[] = [];

  try {
    await waitForServer(BASE_URL);
    const browser = await chromium.launch();

    try {
      // 1. Matrix: routes x viewports x themes + axe-core + screenshots
      for (const theme of THEMES) {
        for (const width of VIEWPORTS) {
          const context = await browser.newContext({
            viewport: { width, height: 900 },
            colorScheme: theme,
          });
          const page = await context.newPage();
          await setTheme(page, theme);

          const consoleErrors: string[] = [];
          const pageErrors: string[] = [];
          page.on("console", (msg) => {
            if (msg.type() === "error") consoleErrors.push(msg.text());
          });
          page.on("pageerror", (err) => {
            pageErrors.push(err.message);
          });

          for (const route of ROUTES) {
            const runAxe =
              width === 1440 || (width === 375 && route.name === "home");

            await page.goto(`${BASE_URL}${route.path}`, {
              waitUntil: "networkidle",
            });
            await page.waitForTimeout(runAxe ? 500 : 150);

            const check = (await page.evaluate(
              `({
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth,
                isDark: document.documentElement.classList.contains("dark"),
              })`,
            )) as { scrollWidth: number; innerWidth: number; isDark: boolean };

            if (check.scrollWidth > check.innerWidth) {
              failures.push(
                `Overflow on ${route.path} (${width}px, ${theme}): scrollWidth=${check.scrollWidth} > innerWidth=${check.innerWidth}`,
              );
            }
            if (theme === "dark" && !check.isDark) {
              failures.push(
                `Missing .dark class on ${route.path} (${width}px)`,
              );
            }
            if (theme === "light" && check.isDark) {
              failures.push(
                `Unexpected .dark class on ${route.path} (${width}px)`,
              );
            }

            if (width === 1440 || (width === 375 && route.name === "home")) {
              const axeResults = await new AxeBuilder({ page })
                .withTags([
                  "wcag2a",
                  "wcag2aa",
                  "wcag21a",
                  "wcag21aa",
                  "wcag22aa",
                ])
                .analyze();
              const seriousOrCritical = axeResults.violations.filter(
                (v) => v.impact === "serious" || v.impact === "critical",
              );
              if (seriousOrCritical.length > 0) {
                for (const v of seriousOrCritical) {
                  failures.push(
                    `Axe [${v.impact}] ${v.id} on ${route.path} (${width}px, ${theme}): ${v.help}`,
                  );
                }
              }
            }

            if (
              route.name === "projects" &&
              width === 1440 &&
              theme === "light"
            ) {
              const cardCount = (await page.evaluate(
                `document.querySelectorAll("[data-project-card]").length`,
              )) as number;
              if (cardCount === 0) {
                failures.push("No [data-project-card] elements found on /projects");
              }
            }

            await page.screenshot({
              path: `.verify/${route.name}-${width}-${theme}.png`,
              fullPage: true,
            });
          }

          if (consoleErrors.length > 0) {
            failures.push(
              `Console errors (${width}px, ${theme}): ${consoleErrors.join(" | ")}`,
            );
          }
          if (pageErrors.length > 0) {
            failures.push(
              `Page errors (${width}px, ${theme}): ${pageErrors.join(" | ")}`,
            );
          }

          await context.close();
        }
      }

      // 2. Private project visibility check & draft blog exclusion
      {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
        });
        const page = await context.newPage();

        await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
        const homeText = (await page.evaluate(
          "document.body.innerText",
        )) as string;
        if (homeText.includes("ROSSO Stack")) {
          failures.push("Private project ROSSO Stack appeared on /");
        }

        await page.goto(`${BASE_URL}/projects`, { waitUntil: "networkidle" });
        const projectsText = (await page.evaluate(
          "document.body.innerText",
        )) as string;
        if (projectsText.includes("ROSSO Stack")) {
          failures.push("Private project ROSSO Stack appeared on /projects");
        }

        await page.goto(`${BASE_URL}/projects/rosso-stack`, {
          waitUntil: "networkidle",
        });
        const privateText = (await page.evaluate(
          "document.body.innerText",
        )) as string;
        if (!privateText.includes("This page does not exist.")) {
          failures.push("Private slug /projects/rosso-stack did not render 404");
        }

        await page.goto(
          `${BASE_URL}/blogs/context-engineering-for-coding-agents`,
          { waitUntil: "networkidle" },
        );
        const draftBlogText = (await page.evaluate(
          "document.body.innerText",
        )) as string;
        if (!draftBlogText.includes("This page does not exist.")) {
          failures.push("Draft blog post remained publicly accessible");
        }

        // Proprietary Munshiji: redaction notice shown, zero GitHub links in page content
        await page.goto(`${BASE_URL}/projects/munshiji`, {
          waitUntil: "networkidle",
        });
        const munshijiText = (await page.evaluate(
          `document.querySelector("main")?.innerText ?? ""`,
        )) as string;
        if (!munshijiText.includes("Technical Internals Redacted")) {
          failures.push(
            "/projects/munshiji did not render 'Technical Internals Redacted'",
          );
        }
        const munshijiGithubLinks = (await page.evaluate(
          `document.querySelectorAll('main a[href*="github.com"]').length`,
        )) as number;
        if (munshijiGithubLinks !== 0) {
          failures.push(
            `/projects/munshiji rendered ${munshijiGithubLinks} GitHub link(s); expected 0`,
          );
        }

        await context.close();
      }

      // 3. CLS & LCP check on / and /projects
      {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
        });
        const page = await context.newPage();
        await page.addInitScript(`
          window.__cls = 0;
          window.__lcp = 0;
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput && typeof entry.value === "number") {
                window.__cls += entry.value;
              }
            }
          }).observe({ type: "layout-shift", buffered: true });
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const last = entries[entries.length - 1];
            if (last) window.__lcp = last.startTime;
          }).observe({ type: "largest-contentful-paint", buffered: true });
        `);

        for (const path of ["/", "/projects"]) {
          await page.goto(`${BASE_URL}${path}`, { waitUntil: "networkidle" });
          await page.waitForTimeout(500);
          const perf = (await page.evaluate(
            `({ cls: window.__cls, lcp: window.__lcp })`,
          )) as { cls: number; lcp: number };
          console.log(
            `Perf ${path}: CLS=${perf.cls.toFixed(4)}, LCP=${perf.lcp.toFixed(0)}ms`,
          );
          if (perf.cls >= 0.05) {
            failures.push(`High CLS on ${path}: ${perf.cls.toFixed(4)} >= 0.05`);
          }
        }
        await context.close();
      }

      // 4. /opensource redirect to /highlights
      {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
        });
        const page = await context.newPage();
        await page.goto(`${BASE_URL}/opensource`, { waitUntil: "networkidle" });
        const pathname = new URL(page.url()).pathname;
        if (pathname !== "/highlights") {
          failures.push(
            `/opensource did not redirect to /highlights (got ${pathname})`,
          );
        }
        await context.close();
      }

      // 5. Reduced motion check on / and /projects/agent-office
      {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        for (const path of ["/", "/projects/agent-office"]) {
          await page.goto(`${BASE_URL}${path}`, { waitUntil: "networkidle" });
          await page.waitForTimeout(600);
          const running = (await page.evaluate(
            `document.getAnimations().filter(a => a.playState === "running").length`,
          )) as number;
          if (running > 0) {
            failures.push(
              `Reduced motion on ${path}: expected 0 running animations, found ${running}`,
            );
          }
        }
        await context.close();
      }

      // 6. Keyboard shortcuts: Cmd/Ctrl+K opens nothing (palette removed), g p navigates to /projects
      {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
        });
        const page = await context.newPage();
        await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

        await page.keyboard.press("Control+k");
        await page.waitForTimeout(500);
        const dialogCount = await page.locator('[role="dialog"]').count();
        if (dialogCount > 0) {
          failures.push(
            `Control+k opened ${dialogCount} dialog(s); command palette should be removed`,
          );
        }

        await page.keyboard.press("g");
        await page.keyboard.press("p");
        await page.waitForURL(`${BASE_URL}/projects`, { timeout: 4000 });
        await context.close();
      }
    } finally {
      await browser.close();
    }
  } finally {
    server.kill();
  }

  if (failures.length > 0) {
    console.error("\nAudit failed:");
    for (const f of failures) console.error(`- ${f}`);
    process.exit(1);
  }

  console.log(
    `\nAudit passed: ${ROUTES.length * VIEWPORTS.length * THEMES.length} matrix checks, privacy/draft isolation, Munshiji redaction, axe-core, CLS, /opensource redirect, reduced-motion, and shortcuts (no Ctrl+K palette).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
