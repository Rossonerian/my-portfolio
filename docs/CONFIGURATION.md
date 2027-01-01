# Configuration

The site builds and runs without any environment variables. Everything here is optional. Keep real values out of the repository.

## Checks and scripts

| Variable | Read by | Default | Purpose |
|---|---|---|---|
| `HIDDEN_PROJECT_NAMES` | `scripts/check-privacy.ts` | none | Names that must not appear in tracked or built files |
| `AUDIT_CHROMIUM` | `scripts/audit.ts` | Playwright's own Chromium | Path to the browser for `bun run audit` |
| `GITHUB_TOKEN` | `automation/github-discovery/discover.ts` | none | Higher GitHub API rate limits |
| `GITHUB_USERNAME` | `automation/github-discovery/discover.ts` | `Rossonerian` | Account to scan for public repositories |
| `GITHUB_ORGS` | `automation/github-discovery/discover.ts` | `Ruud-en-Blauw` | Organisations to scan, separated by commas. An empty value skips them |

Hidden names can also go in a git-ignored file called `.hidden-projects.local`, one per line. With neither source set, the privacy check prints a warning and skips the name search. Its other checks still run.

`github-profile/generate-pitch.mjs` runs in the GitHub profile repository. It reads `GITHUB_TOKEN` and `GITHUB_REPOSITORY_OWNER`, which GitHub Actions supplies.

## Serverless functions

The functions in `api/` are for Vercel. No page calls them at present, and `bun run dev` does not serve them. Without their variables they answer "not available".

| Variable | Read by | Purpose |
|---|---|---|
| `GITHUB_TOKEN` | `api/github.ts` | Reads the contribution calendar and top public repositories |
| `SUPABASE_URL` | `api/visitors.ts` | Supabase project address |
| `SUPABASE_SERVICE_ROLE_KEY` | `api/visitors.ts` | Server-side key. Never expose it to the browser |
| `VISITOR_SALT` | `api/visitors.ts` | Salt for the daily visitor hash |

Before turning on the visitor count, run [`visitors.sql`](visitors.sql) in Supabase and set your own random `VISITOR_SALT`. The fallback value is public in the source, so hashes made with it are not private.
