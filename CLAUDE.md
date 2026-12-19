# Hololive Fusion Generator

A static web page that combines two Hololive talents into one name and portrait, drawn on a canvas in the browser. Vanilla JS, bundled with webpack, deployed to GitHub Pages. The project calls characters "talents".

## Commands

- `npm test`: Jest. Covers only `src/js/lib/` (names, talent lookup, util); nothing tests drawing.
- `npm run dev`: webpack dev server on `0.0.0.0`, port 8080 by default. Check drawing changes here.
- `npm run build`: production build into `dist/` (gitignored). npm also runs `postbuild` automatically, which uses the Windows `copy` command to put `CNAME` in `dist/`.
- `npm run deploy`: builds and pushes `dist/` to the `gh-pages` branch, which **publishes the live site**. Ask before running it.
- `python scripts/validate-talent.py [id ...]`: checks talents' JSON against their image files. Needs Pillow.

The project uses npm (`package-lock.json`); don't switch it to pnpm. The "Browserslist: caniuse-lite is outdated" warning is harmless.

## Layout

- `src/js/json/talents.json`: every talent's name parts and drawing data. Entry order is the dropdown order.
- `src/js/json/customNames.json`: name overrides for specific pairs, keyed `"<idA> <idB>"`.
- `src/js/draw.js`: canvas drawing (layering, blending, mirror mode).
- `src/js/main.js`: the picker UI, dropdown, buttons, URL parameters (`?f=<id>&s=<id>`).
- `src/js/lib/`: CommonJS modules so Jest can `require` them; webpack bundles them alongside the ES modules.
- `src/js/lib/backgroundImages.js`: runs at build time through `val-loader` and lists `static/images/backgrounds/`.
- `static/`: copied as-is into the build. Talent images are `static/images/talents/<id>-<layer>.webp`.

## Code style

Formatted with Prettier, but no config is committed. Match the existing code: tabs, double quotes, about 100 columns, no spaces inside braces (`{x: 0}`), no trailing commas. `.eslintrc.json` (extends `eslint:all`) exists locally but is gitignored.

## Adding a talent

Read [docs/adding-a-talent.md](docs/adding-a-talent.md) first. It covers how fusions are drawn, every image layer and JSON field, how to measure coordinates, name rules, verification and pitfalls. The two pitfalls that cost the most time:

- A missing or misnamed image makes the fusion hang with a blank canvas and no error. Run the validator.
- `rotation` turns the canvas around the image's top-left corner, so a tilted talent's `second` coordinates are in a rotated frame.

The layer art (painting out the face, cutting out features, grayscale masks) is manual image-editor work done by the user. Claude's part is measuring coordinates, writing the JSON, making the `medium`/`small` thumbnails, checking names, validating and checking the result in the browser.

## Known issues

- `printAllNameVariations()` and `printAllNameVariationsForTalent()` in `src/js/lib/name.js` print "Undefined Undefined" on every line. `getFullNameStringDebug` reads `.lastName`/`.firstName`, but talents store `.name.last`/`.name.first` and fusions `.last`/`.first`. The tests only count `console.log` calls, so they pass. The guide has a working name-preview command.

## Status (2026-12-19)

14 talents, all enabled. The README says development is on hold. Next planned work: adding a talent; which one hasn't been decided.
