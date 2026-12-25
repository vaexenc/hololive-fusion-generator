# Hololive Fusion Generator

A static web page that combines two Hololive talents into one name and portrait, drawn on a canvas in the browser. React and TypeScript, styled with Tailwind, built with Vite, deployed to GitHub Pages. The project calls characters "talents".

## Commands

- `pnpm dev`: Vite dev server on all interfaces, on port 45346. Check drawing changes here. `?edit` in the URL opens the talent editor.
- `pnpm test`: Vitest. Covers `src/lib/` (names, talent lookup, talent search, picking talents, tonal ramps, headpats, util) and the talent editor's change list; nothing tests drawing.
- `pnpm lint`: Oxlint.
- `pnpm fmt`: formats with oxfmt (`.oxfmtrc.json`). `pnpm fmt:check` only reports. On Windows it can fail after a merge or cherry-pick because of CRLF line endings; `pnpm fmt` fixes that without changing the content.
- `pnpm build`: type-checks with `tsc -b`, then builds into `dist/` (gitignored). `static/CNAME` is copied along.
- `pnpm release`: builds and pushes `dist/` to the `gh-pages` branch, which **publishes the live site**. Ask before running it. (Not `pnpm deploy`, which is a built-in pnpm command.)
- `python scripts/validate-talent.py [id ...]`: checks talents' data against their image files. Needs Pillow and Node 24.
- `node scripts/print-names.ts [id ...]`: prints the fused names of every pair, or only of pairs with these talents. Needs Node 24.
- `pnpm dlx --package=playwright node scripts/render-fusions.js <out folder> <picture> ...`: renders fusions and sheets of faces to PNG files, such as `faces-on:niko` or `kiara:niko`. The top of the script lists the pictures. Playwright isn't a dependency; this command fetches it for one run.
- `node scripts/face-proportions.ts [id ...]`: compares face values with the range of the approved talents. Needs Node 24.
- `python scripts/show-eyes.py <id> <out.png>`, `show-masks.py <id> <out folder>` and `compare-unmasked.py <id> ...`: check a talent's eye cutouts, its masks, and the parts outside the masks. They need Pillow, the last two also NumPy.

The project uses pnpm (`pnpm-lock.yaml`). Each git worktree needs its own `pnpm install`; never share `node_modules` between checkouts.

## Layout

- `src/data/talents.ts`: every talent's name parts and drawing data, as a TypeScript object literal. Entry order is the dropdown order. The `Talent` type in `src/lib/talent.ts` describes it, and `tsc` checks every entry against it, including misspelled fields.
- `src/data/customNames.ts`: name overrides for specific pairs, keyed `"<idA> <idB>"`.
- `src/lib/draw.ts`: canvas drawing (layering, blending). Builds fusions at 1000×1000, then scales them to the screen pixels the canvas covers. Keeps the last few fusions and prefetches the layers of the pairs one arrow press away.
- `src/lib/headpat.ts`, `src/components/Headpat.tsx`: headpats, by rubbing the head on the portrait. The head's place comes from the body's `second` face positions, so talents need no data for it. `draw.ts` draws the closed eyes.
- `src/lib/`: plain TypeScript with no React (names, talents, talent search, selection logic, backgrounds, headpats). Node 24 can import these directly, e.g. `node -e "import('./src/lib/name.ts').then(...)"`.
- `src/dev/`: the talent editor, dev only (`?edit`; the build leaves it out). Sliders for the positions of the talents on screen, which change the talent objects in place and redraw. The changes stay in localStorage and are copied as `<id>.<path>: old -> new` lines for `talents.ts`. [docs/adding-a-talent.md](docs/adding-a-talent.md#measuring) explains its use.
- `src/App.tsx`, `src/components/`: the React UI. `App` holds the state (both picks, background, info panel); `main.tsx` reads the URL parameters (`?f=<id>&s=<id>`, and `edit` in dev). If the URL has `f` or `s`, `App` keeps both on the current picks.
- `src/index.css`: Tailwind setup: fonts, the `tall`/`wide` layout variants, keyframes, and the few rules that don't fit utility classes.
- `vite.config.ts`: also defines `virtual:background-images`, the build-time list of `static/images/backgrounds/`.
- `static/`: Vite's public folder, copied as-is into the build. Talent images are `static/images/talents/<id>/<layer>.webp`; `getTalentImageUrl` in `src/lib/talent.ts` builds their URLs.

`_ignore/` is gitignored scratch space for previews, scripts, source art and worktrees. Assume that it is empty. Docs, code and commit messages must not depend on anything in it.

## Code style

Formatted with oxfmt (`.oxfmtrc.json`): tabs, double quotes, 120 columns, no spaces inside braces (`{x: 0}`), trailing commas in multi-line structures, sorted imports.

React: the React Compiler memoizes components, so don't add `useMemo`, `useCallback` or `memo`. Keep render pure.

Tailwind: text sizes, icon sizes and spacing use only Tailwind's default scale (`text-*`, `size-*`, the classic spacing steps), picking the nearest step rather than arbitrary values. Viewport and percentage values, colors, radii and shadows may stay arbitrary. Icons are Material Icons (Outlined) from `@material-design-icons/svg`, imported through SVGR as `...svg?react`. Brand logos (GitHub, X) come from `simple-icons` the same way. Fonts are self-hosted from `@fontsource`.

## Adding a talent

Read [docs/adding-a-talent.md](docs/adding-a-talent.md) first. It covers how fusions are drawn, every image layer and data field, how to measure coordinates, name rules, verification and pitfalls. The two pitfalls that cost the most time:

- A missing or misnamed image leaves the loading indicator up for good, with only a console error ("Could not load ..."). Run the validator.
- `rotation` turns the canvas around the image's top-left corner, so a tilted talent's `second` coordinates are in a rotated frame.

Before committing a new talent or a mask repair, complete the [mask coverage checks](docs/adding-a-talent.md#mask-coverage-checks). Compare the original and flat-color masks with 1000×1000 browser renders using Botan, Towa, Haato, Kiara, Aqua and Gura as donors. Inspect fine details at 400% zoom and check alpha coverage and grayscale shading separately. The validator and tests can't detect visible gaps or color bleeding.

[docs/talent-brief.md](docs/talent-brief.md) has the steps for making one talent, and is the brief to give to a subagent. [docs/decisions.md](docs/decisions.md) lists what is settled for the existing talents: coloring, names and accepted flaws. Read it before you change or remake a talent, and don't raise its points again.

The layer art of the 14 talents added before December 2026 (painting out the face, cutting out features, grayscale masks) was done by hand in an image editor. The layers of the later ones, and of the seven that were remade since (Sora, Fubuki, Haato, Okayu, Korone, Pekora and Ame), were built with scripts, as [the guide](docs/adding-a-talent.md#making-the-layers) describes. Those scripts were written for one picture each and aren't in the repository, and neither is the source art.

### Face parameter baseline

The face parameters (eyes, mouth and nose in `first` and `second`) of the 14 talents added before December 2026 are approved: `sora`, `fubuki`, `haato`, `okayu`, `korone`, `pekora`, `coco`, `ollie`, `anya`, `calli`, `kiara`, `ina`, `gura` and `ame`. They are the baseline for good-looking faces. Compare other talents' proportions with these 14 only, and don't change their values unless asked.

Fubuki, Pekora and Ame were remade from larger images on 2026-12-22. That changed their `first` values, because the feature images are new. Their `second` values are still the approved ones.

A common mistake is measuring the eye corners at the lash tips instead of the eye itself. In `first.eyes` it makes the talent's eyes too small on other faces. In `second.eyes` it makes other talents' eyes too big on theirs.

## Working with the user

- **Start only on a clear go.** Begin a new talent, a remake, subagents or worktrees only when the user says so ("go", "implement ..."). Picking an option, adding a detail or asking a question isn't a go. Don't stop running work without asking either.
- **"Show me", "preview" and "give examples" mean pictures only.** Change nothing until the user says to apply it.
- **Talent image work goes to subagents,** one per talent, each with its own worktree and branch, at most 15 at once. Look at every result yourself, enlarged and next to the original, and send it back if something is rough. Bring finished work into the current branch without asking, one commit per talent.
- **Changes to face values,** such as "the eyes are too large on others": render the current value next to two or three others on several talents, pick the best one, apply it and show before and after.
- **Do exactly what was asked.** If a change would also alter how other talents look, leave that part out and mention it.
- **Commits:** commit as you go, one new commit per change. Squash only when asked, and never commits that are already pushed. Only a subject line, no body and no attribution lines. New talents are `create <id>`, remakes `remake <id>`.
- `talents.ts` has no comments.
- Show results as pictures, with before and after where it helps.

## Status (2026-12-25)

78 talents, all enabled. Hoshimachi Suisei (`suisei`), Tokoyami Towa (`towa`), Shishiro Botan (`botan`), Omaru Polka (`polka`), Momosuzu Nene (`nene`), Pavolia Reine (`reine`), and Yukihana Lamy (`lamy`) were added on 2026-12-19. Minato Aqua (`aqua`), Ookami Mio (`mio`), Amane Kanata (`kanata`), Ceres Fauna (`fauna`), La+ Darknesss (`laplus`), Moona Hoshinova (`moona`), Natsuiro Matsuri (`matsuri`), Kazama Iroha (`iroha`), Takane Lui (`lui`), and Shiranui Flare (`flare`) were added on 2026-12-20. Airani Iofifteen (`iofi`), Tsukumo Sana (`sana`), IRyS (`irys`), Otonose Kanade (`kanade`), Ayunda Risu (`risu`), Aki Rosenthal (`aki`), Hakos Baelz (`bae`), Sakamata Chloe (`chloe`), Nakiri Ayame (`ayame`), and Murasaki Shion (`shion`) were added on 2026-12-21. Himemori Luna (`luna`), Tsunomaki Watame (`watame`), Shirogane Noel (`noel`), Oozora Subaru (`subaru`), Houshou Marine (`marine`), Vestia Zeta (`zeta`), Kovalskia Kaela (`kaela`), Kanaeru Kobo (`kobo`), Ravencroft Nerissa (`nerissa`), Koseki Bijou (`bijou`), Nanashi Mumei (`mumei`), and Novella Shiori (`shiori`) were added on 2026-12-22. Bloodflame Elizabeth (`elizabeth`), Immergreen Cecilia (`cecilia`), Ouro Kronii (`kronii`), Abyssgard Fuwawa (`fuwawa`), Yuzuki Choco (`choco`), Murin Gigi (`gigi`), Panthera Raora (`raora`), Abyssgard Mococo (`mococo`), Hakui Koyori (`koyori`), Todoroki Hajime (`hajime`), Hiodoshi Ao (`ao`), Sakura Miko (`miko`), Juufuutei Raden (`raden`), AZKi (`azki`), Ichijou Ririka (`ririka`), and Roboco (`roboco`) were added on 2026-12-24. Rindo Chihaya (`chihaya`), Kikirara Vivi (`vivi`), Achichi Mela (`mela`), Mizumiya Su (`su`), Suzuna Tsuzuri (`tsuzuri`), Isaki Riona (`riona`), Koganei Niko (`niko`), Sorashina Sopia (`sopia`), and Hyakuto Kyoko (`kyoko`) were added on 2026-12-25.
