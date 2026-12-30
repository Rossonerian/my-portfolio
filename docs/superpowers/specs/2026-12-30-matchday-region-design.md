# Matchday Region: portfolio and GitHub profile redesign

Status: direction approved 2026-12-30. Amended the same day: Karmi is proprietary, and one undisclosed project gets a teaser.

This file lives in a public repository. It must never name a hidden project.

## Intent

Make the portfolio memorable and lively, show Hardhik's strengths and current projects properly, keep private work private, and give the GitHub profile README the same look. Readers are recruiters, engineering managers, founders and collaborators.

## Goals

1. A football and monster-collecting theme in original pixel art, across the whole scroll.
2. Name, role, availability and the main action readable at once. No loading or "press start" screen.
3. An up-to-date project registry with honest status and real screenshots.
4. Hidden projects absent from the source, the built site, the sitemap and the profile README.
5. A profile README drawn from the same art, in light and dark.

## Non-goals

- A playable game, sound, a CMS, or a framework change.
- Rewriting git history in either repository.
- New pages or new blog posts.

## Anti-goals

- Content a visitor must play or wait to reach.
- Pokémon names, characters, sprites, logos, fonts or close look-alikes. The same applies to real clubs, crests, kits and players.
- Invented statistics: no skill percentages, power levels or fake match scores presented as facts.
- Body text in a pixel font.

## Approaches considered

| Approach | Trade-off | Result |
|---|---|---|
| Playable world (canvas game) | Most striking, but hides content, is weak on phones and hard to make accessible | Rejected |
| Pixel skin over the current layout | Cheap, but reads as a theme and does not show the strengths better | Rejected |
| Themed scroll: normal page, pixel scenes, scroll-linked ball | Content stays plain HTML and the theme carries the structure | Chosen by Hardhik |

## Page design

The home page is one match. Each section has a plain, descriptive heading; the match label is a small secondary tag, so nobody has to decode the theme.

| Section | Match label | Content |
|---|---|---|
| Hero | Kick-off | Dusk stadium, crowd moving in steps, the trainer-footballer with a companion creature. Name, role, location, availability, work button, social links |
| Selected Work | Starting XI | The five featured projects as large cards |
| More projects | The bench | Remaining visible projects as compact cards, linking to `/projects` |
| Strengths | Formation | Pitch board: AI systems in attack, backend in midfield, native apps and web in defence. Each position lists real tools and links to projects that prove it |
| Experience | Match report | Existing timeline |
| About | Trainer card | Existing copy and education |
| Contact | Full time | The ball reaches the net. Email, copy email, GitHub, LinkedIn |

"Currently Building" stops being a separate list. Active projects carry an "In play" tag instead.

"Starting XI" is a football phrase here, not a count. Visible copy must not claim eleven projects.

### Project card

- One original creature per project, drawn from what the project does.
- Type badges from the real stack, for example Rust, Swift, Kotlin, Python, Web, AI.
- Real screenshot when one exists. Otherwise the creature in a small scene, never a mock screenshot.
- Status, role, contribution and links as today.

### Scroll

- Wide screens: a ball travels down a touchline in the page margin, linked to scroll position.
- Narrow screens: a slim progress line with a small ball. It never covers content.
- Sections reveal in short stepped movements, once. Content is visible without JavaScript-driven reveal finishing.
- The page scrolls normally. Nothing pins or hijacks it.

### Style

- Pixel font for the name, section headings and short labels. Geist for reading, Geist Mono for technical details.
- Light theme is a day match, dark theme is a night match under floodlights.
- Square corners, solid pixel borders, hard shadows. No blur, glow or scanline overlay.
- `prefers-reduced-motion`: static scenes, no ball movement, no stepped reveals.
- Text meets WCAG 2.2 AA in both themes. Decorative art is hidden from assistive technology.

### Other pages

`/projects`, project detail, `/highlights`, `/uses`, `/blogs`, `/contact` and the not-found page take the new tokens, headings and creatures. Their structure stays.

## Project registry

| Level | Projects | Visitors see |
|---|---|---|
| Public | Agent Office, Pebble (new), PaisaProof, GlassMail, Parakh, BriefReady, FieldYield, Lclock, DHARA, VERITY | Everything |
| Proprietary | Karmi, Pearl, Munshiji, Axiom | Overview with a "Scouting report sealed" card, silhouette creature, no source link |
| Teaser | One undisclosed project | A darker, fully blacked-out creature labelled "???" and one vague sentence about its purpose. No name, stack, role, status, link or page |
| Hidden | Anything else | Nothing, in any file |

- Pebble facts: offline-first Markdown daily and card notes for web, desktop and mobile; TypeScript, React, Yjs, Tauri, Capacitor; public repository `Rossonerian/cross_platform_notesapp`; MIT; status active; unsigned v0 builds; working title. Do not claim it is released or production ready.
- Karmi keeps its featured place but loses its source link, architecture, decisions and quickstart. Its text must also drop internal details that the sealed card is meant to withhold.
- Teaser sentence: "Helps a team of AI coding agents work together." It is stored apart from the project registry, so it has no slug and cannot get a page, a search result or a sitemap entry.
- Agent Office facts: latest release v2.1.3 (2026-12-26); macOS, Linux and Windows.
- Featured order stays: Agent Office, Pearl, Karmi, PaisaProof, GlassMail. Pebble is on the bench, tagged "In play".

## Privacy

Today a hidden entry sits in the registry and is only filtered at run time, so its text reaches the public JavaScript and the public repository.

- Remove the hidden entry and every mention of it from tracked files.
- Remove `private` from the visibility type, so a hidden project cannot be written into the registry.
- Add a check that runs in the build and fails when:
  - a project slug is not on a committed allow-list of visible slugs;
  - a proprietary project has a source link;
  - the built files contain a term from an optional, git-ignored local list of hidden names.
- The committed check must not contain hidden names, plain or hashed.
- A separate, network-using check confirms each source link opens without sign-in. It is not part of the build.
- The discovery automation must propose only public repositories.
- The teaser's real name is treated as a hidden name.
- Old commits keep the old entry. This is accepted.

## GitHub profile README

- Repository `Rossonerian/Rossonerian`.
- Animated SVG stadium banner; cards for the featured projects, each linking to its case study; strengths; contribution graph drawn as a pitch, refreshed daily by a GitHub Action; links.
- Light and dark files through `<picture>`. SVGs are self-contained: no scripts, external fonts or external images. Text in art is drawn as shapes. Each has useful alt text, and animation stops under reduced motion.
- Real Markdown text carries the key facts, so the page works when images fail.
- Removes the GitSkins blocks, the hidden project's link, stale counts and old preview images. Replaces the snake and GitAscii workflows.

## Constraints

- Keep React 19, Vite, Tailwind 4, Motion, React Router and Vercel. The one new runtime dependency allowed is a self-hosted pixel font.
- One art source: sprites are palette-indexed text grids in the repository. The site and the README generator both draw from them.
- Existing checks stay green: type check, lint, build, and the Playwright and axe audit at 375, 768 and 1440 px in both themes.
- No layout shift from art, and no continuous animation while a scene is off screen.
- Nothing is pushed to either repository without Hardhik's approval.

## Left to the builder

Exact palette, creature designs, sprite sizes, pixel font, file layout and animation timing.
