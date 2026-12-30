# DESIGN.md: Matchday Region

The site is one football match in original pixel art, with one creature per project. The approved design is in `docs/superpowers/specs/2026-12-30-matchday-region-design.md`. This file is the working summary.

## Principles

1. **Content first.** Name, role and main action are readable at once. Nothing waits for an animation, and nothing is gated behind play.
2. **Original art only.** No Pokémon, club, kit, player or logo look-alikes.
3. **Real evidence.** Real screenshots, links and tools. No skill percentages, power levels or invented scores.
4. **Plain words lead.** Headings say "Selected Work". Match terms such as "Starting XI" are small tags beside them.
5. **One registry.** `src/data/projects.ts` holds every visible project. Hidden work is never written to a tracked file.

## Visibility

| Level | Shown |
|---|---|
| `public` | Full case study and links |
| `proprietary` | Overview, silhouette creature, "Scouting report sealed". No source link or internals |
| Teaser | "???" and one hint, from `src/data/teaser.ts`. No page |

## Art

- Sprites are text grids in `src/art/`, drawn with the palette in `src/art/palette.ts`. Creatures are 24x24 and keyed by project slug.
- `PixelSprite` draws them in React. `scripts/build-art.ts` writes the stadium backgrounds and favicon. `github-profile/generate.ts` draws the README art from the same sprites.
- Run `bun run art:build` and `bun run profile:build` after changing a sprite. Tests fail when the files are out of date.
- Scale sprites by whole numbers only.

## Style

- Tokens are in `src/index.css`. Light is a day match, dark is a night match.
- `font-pixel` (Jersey 15) is for headings, tags and short labels. Geist is for reading, Geist Mono for technical details.
- Square corners, `.pixel-panel` borders with hard shadows. No blur, glow, soft gradient or scanlines.

## Motion

- Movement is stepped, and uses `transform` and `opacity` only.
- The page scrolls natively. The ball beside it only follows.
- Sprites stop off screen. Under `prefers-reduced-motion` every scene is still and complete.
