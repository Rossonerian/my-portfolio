# Portfolio Maintenance Guide

## 1. Local Development & Verification

```bash
bun install
bun run dev          # Local Vite dev server
bun run typecheck    # TypeScript check (tsc --noEmit)
bun run lint         # ESLint across repository
bun run build        # Production build (tsc -b && vite build)
bun run todo         # Scan src/data/** for unresolved TODO(ADD|VERIFY) markers
bun run audit        # Playwright full-matrix + axe-core WCAG 2.2 AA + CLS + reduced-motion audit
```

## 2. Authoritative Project Registry (`src/data/projects.ts`)

`src/data/projects.ts` is the single source of truth for all work shown across `/`, `/projects`, `/projects/:slug`, and `CommandPalette`.

### Visibility Controls
- **`"public"`**: Open-source or publicly documented project. Renders full case study, architecture flow, decisions, quickstart, and repository/live links.
- **`"proprietary"`**: Approved high-level overview only. Renders problem, role, contribution, and `RedactedNotice`; omits internal source links and private implementation details.
- **`"private"`**: Excluded from `publicProjects`, `selectedWorkProjects`, `currentlyBuildingProjects`, `CommandPalette`, and `sitemap.xml`. Navigating to `/projects/<private-slug>` renders `404 Not Found`.

### Ordering Selected Work
- Set `featured: true` and `featuredRank: 1..5` on the top 3–5 entries.
- Set `currentlyBuilding: true` on active builds to include them in the homepage `Currently Building` list.
- Store verified screenshots in `public/screenshots/` as compressed `.webp` assets (`< 150 KB` preferred) and reference them via `image` and `screenshots`.

## 3. Publishing Technical Writing (`src/data/blogs.ts`)

- Only entries with `draft: false` appear on `/`, `/blogs`, `CommandPalette`, and `/blogs/:slug`.
- Add new Markdown files under `src/content/blogs/<slug>.md`, register metadata in `src/data/blogs.ts` with `draft: true` while drafting, and flip to `draft: false` only when ready to publish (and add the URL to `public/sitemap.xml`).

## 4. GitHub Project Discovery Automation (`automation/github-discovery/`)

- Runs independently of the Vite app via `bun automation/github-discovery/discover.ts` (or weekly via `.github/workflows/project-discovery.yml`).
- Never edits `src/data/projects.ts` directly. Instead, it writes proposal JSON + `PROPOSAL_SUMMARY.md` to `automation/github-discovery/proposals/` and opens a Draft PR in CI for explicit human approval.
- Ensure `GITHUB_TOKEN` stays in environment variables or GitHub Actions secrets—never commit tokens or private repository data.
