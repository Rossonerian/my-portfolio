# Hardhik Bhatia's portfolio

The source of [www.hardhikbhatia.cv](https://www.hardhikbhatia.cv), a pixel-art football-themed site that shows recruiters and collaborators what Hardhik Bhatia builds.

[![Pixel-art football stadium by day, with a sign reading "Hardhik Bhatia: AI systems, developer tools, apps" above a player, a ball and a small mascot](public/og.png)](https://www.hardhikbhatia.cv)

**Status:** live and maintained. This is a personal site, not a template.

Each project has its own page with the problem, Hardhik's role and contribution. The site has light and dark themes, a technology filter and keyboard shortcuts, and it respects reduced-motion settings.

## Run it locally

You need [Bun](https://bun.sh) 1.4.5 and [Node.js](https://nodejs.org) 22.22 or later in the 22 line, or 24 or later.

```bash
git clone https://github.com/Rossonerian/my-portfolio.git
cd my-portfolio
bun install
bun run dev
```

Open the address Vite prints, normally `http://localhost:5173`. No accounts or keys are needed.

## Stack

React, TypeScript, Vite, Tailwind CSS and Motion, with Bun for scripts and tests. Hosted on Vercel. Interface parts come from [shadcn/ui](https://ui.shadcn.com), [Radix UI](https://www.radix-ui.com), [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org). Fonts are [Jersey 15](https://fonts.google.com/specimen/Jersey+15) and [Geist](https://vercel.com/font).

## Scripts

Besides the usual `dev`, `build`, `preview`, `test`, `lint` and `typecheck`:

| Command | What it does |
|---|---|
| `bun run audit` | Checks every page in a browser for accessibility, layout shift and reduced motion. Build first |
| `bun run check:privacy` | Fails if a private project gains a source link or internal details. `build` runs it too |
| `bun run check:links` | Confirms that project source links open |
| `bun run todo` | Lists unfinished placeholders in the content |
| `bun run art:build` | Redraws the stadium backgrounds and favicon from the sprites |
| `bun run profile:build` | Redraws the [GitHub profile README](github-profile/README.md) and its images |

The audit needs a Chromium. Install one with `bunx playwright install chromium`, or set `AUDIT_CHROMIUM` to an existing one.

## Documentation

- [DESIGN.md](DESIGN.md): visual style, art and motion rules
- [CONTEXT.md](CONTEXT.md): profile facts and content source
- [Maintenance guide](docs/MAINTENANCE.md): adding projects, code layout and known limitations
- [Configuration](docs/CONFIGURATION.md): optional environment variables

There is no CI for tests or lint yet, so run them before you push. Report bugs in [issues](https://github.com/Rossonerian/my-portfolio/issues).

## Credits and licence

Built and maintained by [Hardhik Bhatia](https://github.com/Rossonerian). Some projects shown were built with teammates; each project page states Hardhik's own role.

The code is under the [MIT licence](LICENSE). The writing, sprites, stadium art and screenshots are not: all rights are reserved, as listed in [LICENSE-CONTENT.md](LICENSE-CONTENT.md). To build your own site from this code, replace them with your own.
