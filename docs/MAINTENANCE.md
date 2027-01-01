# Portfolio Maintenance Guide

## 1. Local Development & Verification

```bash
bun install
bun run dev          # Local Vite dev server
bun run typecheck    # TypeScript check (tsc -b)
bun run lint         # ESLint across repository
bun run build        # Production build (tsc -b && vite build)
bun run todo         # Scan src/data/** for unresolved TODO(ADD|VERIFY) markers
bun run audit        # Playwright full-matrix + axe-core WCAG 2.2 AA + CLS + reduced-motion audit
```

## 2. Authoritative Project Registry (`src/data/projects.ts`)

`src/data/projects.ts` is the single source of truth for all work shown across `/`, `/projects`, and `/projects/:slug`.

### Visibility Controls
- **`"public"`**: Open-source or publicly documented project. Renders full case study, architecture flow, decisions, quickstart, and repository/live links.
- **`"proprietary"`**: Approved high-level overview only. Renders problem, role, contribution, and `RedactedNotice`; omits internal source links and private implementation details.
- **Teaser**: one undisclosed project, stored in `src/data/teaser.ts` with a hint only. No slug, so no page.
- **Hidden**: not written to any tracked file. There is no `"private"` value, because this repository and its bundle are public.

`bun run build` runs `scripts/check-privacy.ts`. It fails when a slug is missing from `scripts/visible-slugs.json` or the sitemap, when a proprietary project has a source link or internals, or when a hidden name appears in a tracked or built file. Hidden names come from the git-ignored `.hidden-projects.local` (one per line) or the `HIDDEN_PROJECT_NAMES` environment variable. `bun run check:links` confirms source links open without sign-in.

### Ordering Selected Work
- Set `featured: true` and `featuredRank: 1..5` on the top 3–5 entries.
- Set `currentlyBuilding: true` on active builds to show the "In play" tag.
- Store verified screenshots in `public/screenshots/` as compressed `.webp` assets (`< 150 KB` preferred) and reference them via `image` and `screenshots`.

## 3. Publishing Technical Writing (`src/data/blogs.ts`)

- Only entries with `draft: false` appear on `/`, `/blogs`, and `/blogs/:slug`.
- Add new Markdown files under `src/content/blogs/<slug>.md`, register metadata in `src/data/blogs.ts` with `draft: true` while drafting, and flip to `draft: false` only when ready to publish (and add the URL to `public/sitemap.xml`).

## 4. GitHub Project Discovery Automation (`automation/github-discovery/`)

- Runs independently of the Vite app via `bun automation/github-discovery/discover.ts` (or weekly via `.github/workflows/project-discovery.yml`).
- Never edits `src/data/projects.ts` directly. Instead, it writes proposal JSON + `PROPOSAL_SUMMARY.md` to `automation/github-discovery/proposals/` and opens a Draft PR in CI for explicit human approval.
- Ensure `GITHUB_TOKEN` stays in environment variables or GitHub Actions secrets—never commit tokens or private repository data.

## Art and audit commands

- `bun run art:build` redraws the stadium backgrounds and favicon after a sprite change.
- `bun run profile:build` redraws the GitHub profile README and its images in `github-profile/`.
- `bun run audit` needs a Playwright browser. To use one that is already installed, set `AUDIT_CHROMIUM` to its path. Stop any other `vite preview` of this project first.

## Adding a project

Add the entry to `src/data/projects.ts`, then its slug to `scripts/visible-slugs.json`, its page address to `public/sitemap.xml` and a creature to `src/art/creatures.ts`. The build or tests fail if one is missing.

## How the code fits together

The site is a React single-page app built with Vite and hosted on Vercel. Content is typed data in `src/data/`, so there is no CMS or database behind the pages. The same sprites draw the site, its stadium backgrounds and the owner's [GitHub profile README](../github-profile/README.md).

```mermaid
flowchart LR
  data["Content<br/>src/data"] --> app["React pages"]
  art["Sprites<br/>src/art"] --> app
  app --> build["Vite build and<br/>privacy check"]
  build --> site["Static site<br/>on Vercel"]
  art --> profile["GitHub profile<br/>images and README"]
  data --> profile
```

| Path | What is there |
|---|---|
| `src/data/` | Profile, projects, highlights and other content |
| `src/art/` | Sprites, palette and drawing code |
| `src/pages/`, `src/components/` | Pages and interface parts |
| `scripts/` | Privacy, link and browser checks, and the art generator |
| `github-profile/` | Generator for the GitHub profile README |
| `automation/github-discovery/` | Script that [suggests new projects](../automation/github-discovery/README.md) for review |
| `api/` | Two optional serverless functions that the site does not use yet |

## Known limitations

- **Checks are not automated.** No CI workflow runs the tests, lint, build or audit on a push or pull request.
- **Project discovery cannot open pull requests yet.** The weekly workflow runs, but GitHub Actions is not allowed to create them in this repository.
- **The functions in `api/` are off.** They cover GitHub contributions and a visitor count. No page calls them, and the local dev server does not run them.
- **No articles are published.** The Blogs page works, but both entries are drafts.
- **JavaScript is required.** Pages are rendered in the browser, so link previews for every page show the home page's title and image.
- **The audit uses Chromium only.** It does not cover Firefox or Safari.
- **Hidden-name checks need your list.** Without one, the build prints a warning and skips that part.
