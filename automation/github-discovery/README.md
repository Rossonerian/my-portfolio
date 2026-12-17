# GitHub Project Discovery Automation

Standalone discovery tool that detects new or meaningfully updated **public** repositories on `Rossonerian` and optional GitHub organizations (`GITHUB_ORGS`, defaulting to `Ruud-en-Blauw`) and drafts reviewable portfolio proposals without ever modifying `src/data/projects.ts` or auto-publishing.

## Design Boundaries

- **Separate from Frontend:** Runs as a standalone Bun script (`discover.ts`) and GitHub Actions workflow. Zero runtime or bundle impact on the Vite application.
- **Public Repositories Only:** Queries `GET /users/<username>/repos?type=public` and `GET /orgs/<org>/repos?type=public`, ignoring `private`, `fork`, `archived`, meta/profile repos (including `.github`), and minimal/trivial repos without substantial READMEs.
- **No Fabricated Details:** Extracts only verifiable GitHub metadata (`description`, `languages`, `topics`, `license`, `homepage`, `releases/latest`, `README` excerpt) and explicitly flags missing fields (`role`, `contribution`, `problem`, `decisions`, `screenshots`, `visibilityApproval`).
- **Human Approval Required:** Outputs files under `automation/github-discovery/proposals/` and opens a **Draft Pull Request** in CI. Entries are added to `src/data/projects.ts` only after explicit owner review.

## Local Usage

```bash
# Preview discovery output without writing files
bun automation/github-discovery/discover.ts --dry-run

# Optional: supply GITHUB_TOKEN for higher API rate limits
GITHUB_TOKEN=your_token_here bun automation/github-discovery/discover.ts --dry-run

# Optional: override organizations (comma-separated, or empty string to skip orgs)
GITHUB_ORGS="Ruud-en-Blauw" bun automation/github-discovery/discover.ts --dry-run

# Write proposals and update state.json
GITHUB_TOKEN=your_token_here bun automation/github-discovery/discover.ts
```

## Security & Least Privilege

- Never commit tokens or `.env` files.
- In GitHub Actions, `.github/workflows/project-discovery.yml` uses the repository's built-in `GITHUB_TOKEN` with `contents: write` and `pull-requests: write` permissions only.
