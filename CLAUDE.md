# Hololive Fusion Generator

A static web page that combines two Hololive talents into one name and portrait, drawn on a canvas in the browser. React and TypeScript, styled with Tailwind, built with Vite, deployed to GitHub Pages. The project calls characters "talents".

## Commands

- `pnpm dev`: Vite dev server on all interfaces, on port 45346. Check drawing changes here. `?edit` in the URL opens the talent editor.
- `pnpm test`: Vitest. Covers `src/lib/` and the talent editor's change list, and checks every talent's data and that it has exactly the image files it needs. Nothing tests how the drawn pixels look.
- `pnpm lint`: Oxlint.
- `pnpm fmt`: formats with oxfmt (`.oxfmtrc.json`). `pnpm fmt:check` only reports. On Windows it can fail after a merge or cherry-pick because of CRLF line endings; `pnpm fmt` fixes that without changing the content.
- `pnpm build`: type-checks with `tsc -b`, then builds into `dist/` (gitignored). `static/CNAME` is copied along.
- `pnpm release`: builds and pushes `dist/` to the `gh-pages` branch, which **publishes the live site**. Ask before running it. (Not `pnpm deploy`, which is a built-in pnpm command.)
- `python scripts/validate-talent.py [id ...]`: checks talents' image files against their data. Needs Pillow and Node 24.
- `node scripts/render-fusions/main.ts <out folder> <picture> ...`: renders fusions and sheets of faces to PNG files, such as `faces-on:niko` or `kiara:niko`. The top of the script lists the pictures.
- [docs/adding-a-talent.md](docs/adding-a-talent.md) describes the other scripts for checking talents.

The project uses pnpm (`pnpm-lock.yaml`). Each git worktree needs its own `pnpm install`; never share `node_modules` between checkouts.

## Layout

- `src/data/talents.ts`: every talent's name parts and drawing data, as a TypeScript object literal. Entry order is the dropdown order. The `Talent` type in `src/lib/talent.ts` describes it, and `tsc` checks every entry against it, including misspelled fields.
- `src/data/customNames.ts`: name overrides for specific pairs, keyed `"<idA> <idB>"`.
- `src/lib/fusionPlan.ts`: which images a fusion draws, how they blend and which colors the masks get.
- `src/lib/draw.ts`: canvas drawing (layering, blending) of that plan, at 1000×1000. `drawHappy.ts` draws the closed eyes for headpats.
- `src/lib/fusions.ts`: what the UI gets its fusions from. Keeps the last few and prefetches the layers of the pairs one arrow press away.
- `src/lib/portrait.ts`: puts a fusion onto white and scales it to the screen pixels the canvas covers.
- `src/lib/shareImage.ts`: the picture that the share button opens. It has the page's look and background, with the fusion, its name, the website's address and the two talents.
- `src/lib/talentImages.ts`: works out the image file names of a talent from its data, and builds their URLs. The drawing code, the image test and the validator use it. The `TalentImage` type has every possible name, so `tsc` rejects a misspelled one.
- `src/lib/face.ts`: turns between the portrait and the rotated frame that the `second` face positions of a tilted head are in. Everything that uses those positions goes through it.
- `src/components/Headpat.tsx`: headpats, by rubbing the head on the portrait. `src/lib/head.ts` finds the head from the body's `second` face positions, so talents need no data for it. `headpatMotion.ts` moves the hand.
- `src/lib/`: plain TypeScript with no React (names, talents, talent search, selection logic, backgrounds, headpats). Node 24 can import these directly, e.g. `node -e "import('./src/lib/name.ts').then(...)"`, except `background.ts` and `backgroundImages.ts`, which need Vite.
- `src/dev/`: the talent editor, dev only (`?edit`; the build leaves it out). Sliders for the positions of the talents on screen. Edits replace the talent objects with changed copies (`replaceTalents`), never change them in place. Components that read a talent's drawing data do so with `useTalent`, so they follow by themselves. The changes stay in localStorage and are copied as `<id>.<path>: old -> new` lines for `talents.ts`. [docs/adding-a-talent.md](docs/adding-a-talent.md#measuring) explains its use.
- `src/App.tsx`, `src/components/`: the React UI. `App` holds the state (both picks, background, info panel); `main.tsx` reads the URL parameters (`?f=<id>&s=<id>`, and `edit` in dev). If the URL has `f` or `s`, `App` keeps both on the current picks.
- `src/index.css`: Tailwind setup: fonts, the `tall`/`wide` layout variants, keyframes, and the few rules that don't fit utility classes.
- `src/lib/backgroundImages.ts`: the list of `static/images/backgrounds/`, made by Vite with `import.meta.glob`.
- `static/`: Vite's public folder, copied as-is into the build. Talent images are `static/images/talents/<id>/<layer>.webp`; `getTalentImageUrl` in `src/lib/talentImages.ts` builds their URLs.
- `scripts/`: checks and previews for talents, run by hand (see [Commands](#commands)). `approved-talents.ts` lists the approved talents. `talents.py` gives the Python scripts the talents' data and image names, from `src/`.
- `test/`: the Vitest tests, one file per module they cover.
- `docs/`:
  - [adding-a-talent.md](docs/adding-a-talent.md): the guide to drawing, images, data and checks
  - [talent-brief.md](docs/talent-brief.md): the steps for making one talent
  - [finding-source-art.md](docs/finding-source-art.md): where to find usable art, and where the current portraits come from

`_ignore/` is gitignored scratch space for previews, scripts, source art and worktrees. Assume that it is empty. Docs, code and commit messages must not depend on anything in it.

## Code style

Formatted with oxfmt (`.oxfmtrc.json`): tabs, double quotes, 120 columns, no spaces inside braces (`{x: 0}`), trailing commas in multi-line structures, sorted imports.

React: the React Compiler memoizes components, so don't add `useMemo`, `useCallback` or `memo`. Keep render pure.

Tailwind: for text sizes, icon sizes and spacing, prefer the nearest step of Tailwind's default scale (`text-*`, `size-*`, the classic spacing steps) over arbitrary values. This is a preference, not a hard rule. Viewport and percentage values, colors, radii and shadows may stay arbitrary. Icons are Material Icons (Outlined) from `@material-design-icons/svg`, imported through SVGR as `...svg?react`. Brand logos (GitHub, X) come from `simple-icons` the same way. Fonts are self-hosted from `@fontsource`.

## Adding a talent

Read [docs/adding-a-talent.md](docs/adding-a-talent.md) first. It covers how fusions are drawn, every image layer and data field, how to measure coordinates, name rules, verification and pitfalls. [docs/talent-brief.md](docs/talent-brief.md) has the steps for making one talent.

With a missing or misnamed image, a fusion never draws. The portrait only shows a "Try again" button, and the console has the error ("Could not load ..."). `pnpm test` and the validator find such files.

Damage from upscaling in a talent's source art is expected to be repaired, but show the user every planned repair and get their approval first. Don't change anything else in the art.

Before committing a new talent or a mask repair, complete the [mask coverage checks](docs/adding-a-talent.md#mask-coverage-checks). The validator and tests can't detect visible gaps or color bleeding.

The [face values](docs/adding-a-talent.md#approved-face-values) of the 14 talents in `approvedIds` in [scripts/approved-talents.ts](scripts/approved-talents.ts) are approved. Don't change them unless asked.
