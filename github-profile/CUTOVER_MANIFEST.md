# Moving this folder to the profile repository

Target: `Rossonerian/Rossonerian`, default branch. Do this only after the owner approves it, and after the portfolio is live, because the README links to its project pages.

Copy:

- `README.md`, replacing the old one
- `assets/`
- `generate-pitch.mjs`
- `.github/workflows/update-pitch.yml`

Remove from the target:

- `.github/workflows/arcade-graph.yml`
- `.github/workflows/gitascii.yml`
- preview images that only the old README used

Leave the `output` and `gitascii` branches unless the owner agrees to delete them.

Then run the "Update contribution pitch" workflow once by hand, and check the README on a phone and a desktop in light and dark mode. To undo it, revert the one commit.

`generate.ts` and `generate.test.ts` stay here. Run `bun run profile:build` after changing a sprite or a featured project, then copy `README.md` and `assets/` again. Do not copy the placeholder `pitch-*.svg` files over live ones.
