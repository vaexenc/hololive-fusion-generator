# Adding a talent

How fusions are drawn, what files and data a new talent needs, and how to check the result. Two other documents go with it:

- [talent-brief.md](talent-brief.md): the steps for one talent, from source art to a commit
- [finding-source-art.md](finding-source-art.md): where to find usable art

The source art isn't in the repository, only the finished layers in `static/images/talents/`.

The project calls characters "talents". A talent's id is a short lowercase name (`gura`, `calli`) used as the key in `talents.ts`, as the image folder name and in URL parameters (`?f=gura&s=calli`). The talent search in the dropdown also finds talents by id.

## How a fusion is drawn

Picking talents A (first) and B (second) gives "A + B". B supplies the body, and A supplies the face features and colors:

1. Start with `tonal-base`, B's clean portrait with the eyes, mouth and nose painted out.
2. Draw A's mouth and nose onto B's face, scaled to B's mouth width.
3. Draw A's eyes scaled to B's eye width. If A has no separate right eye, mirror the left eye.
4. Recolor each of B's masks (`hair-N`, `body-N`, `etc-N`) with A's palettes (see [Recoloring](#recoloring)). Masks are drawn over the eyes, so hair can cover them. Set `areEyesOnTop` to reverse that.

If A and B are the same talent, the app shows `original` unchanged.

During a headpat, drawn closed eyes and a blush replace A's eyes in step 3. A talent on their own body gets them on `original`, with the area around the eyes taken from `base`.

So every talent needs two parts of drawing data: `first` (its features and palettes, used when it's A) and `second` (where things go on its face and its recolor masks, used when it's B).

The code is in [src/lib/draw.ts](../src/lib/draw.ts) (`drawFused`, `drawFeature`, `drawTonalLayers`) and [src/lib/fusionPlan.ts](../src/lib/fusionPlan.ts) (`planFusion`), and the data in [src/data/talents.ts](../src/data/talents.ts). The `Talent` type in [src/lib/talent.ts](../src/lib/talent.ts) lists every field. Because the data is TypeScript, `tsc` checks every entry: the editor underlines a missing, misspelled or wrongly typed field as you type, and `pnpm build` rejects it.

### Recoloring

Run `pnpm dev` and open [Gura on Ollie](http://localhost:45346/?f=gura&s=ollie) or [Ollie on Gura](http://localhost:45346/?f=ollie&s=gura).

The body supplies a lossless 1000 × 1000 RGBA `tonal-base.webp`, grayscale masks, and seven lightness levels per mask. All masks share the same standard levels, unless `second.masks` gives one its own `levels`. The first talent supplies seven matching colors per palette in `first.palettes.hair`, `.body` and `.etc`, from ink through highlights. Pick them from this talent's own art. The renderer measures HSL lightness on the mask and interpolates between those colors. Mask alpha controls coverage. For near-white materials, a mask's `highlightLimit` sets the fraction of contrast retained above the midtone (default 1). A mask's optional `palette` gives it seven fixed colors instead of the first talent's, for a part that keeps its own color but lies over the eyes, such as the frame of Niko's glasses.

Each mask has its own shading. This keeps a light stripe from brightening the dark fabric under its antialiased edge. Extend each material's shading to the edge of its own mask. The clean portrait supplies the face, the uncolored parts and the silhouette.

## Checklist

The commit for a new talent contains:

- [ ] Images in `static/images/talents/<id>/` (see [Images](#images))
- [ ] An entry in `src/data/talents.ts` (see [Data entry](#data-entry))
- [ ] The count in `README.md`
- [ ] The source of the art in the table in [finding-source-art.md](finding-source-art.md#where-the-current-portraits-come-from)
- [ ] Optional: name overrides in `src/data/customNames.ts` (see [Names](#names))
- [ ] Optional: a credit in `src/components/InfoPanel.tsx` if the art needs one
- [ ] Optional: a name test in `test/name.test.ts`

The info panel's talent count and combination count update by themselves.

Before committing, complete [verification](#verifying), including the [mask coverage checks](#mask-coverage-checks).

## Images

Each talent's images go in its own folder, `static/images/talents/<id>/`, named by layer as in the table. All images are `.webp`. Save `tonal-base` and the mouth, nose and eye images losslessly, and everything else with lossy compression. Existing `base` files are 60–230 KB.

| File | Size | Channels | Contents |
|---|---|---|---|
| `original.webp` | same as base | RGB | The full portrait: the source art, cropped, scaled and put on white. Apart from that, only repairs that the user approved may change it. |
| `base.webp` | 1000×1000 | RGB | The portrait with eyes, mouth and nose painted out. Keep the whole eyebrows and the blush. Continue the shading of the skin instead of filling in one flat color, which shows as a light patch around other mouths. Check with the contrast raised. |
| `tonal-base.webp` | 1000×1000 | RGBA | The picture that fusions on this body start from: `base` with a transparent background. Where a colored part meets an uncolored one, it holds only the uncolored part's color (see [Recolor masks](#recolor-masks)). Save it losslessly. Coco, Anya, Calli, Kiara and Ina have a white background instead. |
| `medium.webp` | 500×500 | RGB | Picker thumbnail. A resize of `original`. |
| `small.webp` | 100×100 | RGB | Dropdown thumbnail. Usually a resize of `original`; Ame's is a chibi drawing. |
| `hair-N.webp`, `body-N`, `etc-N` | same as base | RGBA | Grayscale recolor masks (see below). N counts from 0. |
| `eye-left.webp` | any | RGBA | The viewer's-left eye, cropped, transparent outside. Keep lashes and eye decorations. Exclude eyebrows and separate eyelid crease lines. |
| `eye-right.webp` | same as eye-left | RGBA | Only when the eyes clearly differ: a different shape or color (such as Ollie's and IRyS's), different markings (such as Polka's), or distinct highlight shapes like stars on opposite sides (such as Suisei's and Iofi's). Ordinary highlight dots or glints on opposite sides and small differences at the edges don't count; leave the file out and the app mirrors `eye-left`. Save it already mirrored, so it looks like a left eye. Check both cutouts against a skin-colored background for stray lines above the lashes. |
| `mouth-blend-sub.webp` | any | RGB | Dark parts of the mouth, on black. Drawn with "difference" blending. |
| `mouth-blend-add.webp` | same as sub | RGB | Light parts of the mouth, on black. Drawn with additive blending. |
| `mouth-cutout.webp` | same as sub | RGBA | An opaque open mouth, drawn normally, such as Okayu's, Ollie's and Pekora's. |
| `nose-sub.webp` | any | RGB | Dark parts of the nose, on black. Every talent needs it. |
| `nose-add.webp` | same as nose-sub | RGB | Light parts of the nose, on black. |

Every talent also needs at least one mouth file. Which mouth files exist must match `mouth.layers` in its entry, and `nose.hasAdd` must match whether there's a `nose-add` file.

### Framing

- Show the head and torso, cut off around the chest or midriff. The whole head has to be in the picture, with hat, horns or ears. A very long part may be cropped, as with Nerissa's horn.
- Leave about 1.9% of the picture's height between the top edge and the topmost point of the talent.
- The head, from the top of the hair to the chin, usually takes up 40 to 50% of the height. Big headgear makes it smaller.
- Look at `original.webp` of a few talents next to yours before you go on. A different size or height is hard to change later, because every layer and value depends on it.

### Making the layers

The layers can be painted by hand in an image editor or built with scripts. Those of the 14 talents added before December 2026 were made by hand. Those of the later ones, and of the seven that were remade since (Sora, Fubuki, Haato, Okayu, Korone, Pekora and Ame), were built with scripts. The scripts were written for one picture each and aren't in the repository. This is how the scripted layers were made:

1. Crop the art and scale it to 2000×2000, on white. This is the detail image that everything else is made from. If the art has transparency, scale with premultiplied alpha.
2. Repair the detail image, but **get the user's approval first**. Enlarged art often has melted jewelry and lettering, invented lines in the irises, jagged outlines or a dirty gray rim. Compare it with the smaller official image. Show the user every place that you want to repair, enlarged and next to the official image, and wait for their answer. Repair the approved places here, so that `original` gets the repair too. Don't redraw, add or remove anything else, not even flaws that the official image has too.
3. Give every pixel a material label: place color seeds inside zones that you set by hand, then grow them. Measure the zones on enlarged crops with a pixel grid.
4. Build each mask only from its own material's pixels.
5. Cut out the eyes, mouth and nose, then paint them out for `base` and `tonal-base`. No trace of eyes, lashes, lid creases, mouth or nose may remain. Keep blush and moles. Keep both eyebrows in full in `base`, as far as `original` shows them. `tonal-base` keeps only fully black ones, because the hair's mask draws the others (see [What gets colored](#what-gets-colored)). Don't mix them up with the lid creases, the lines between the eyebrows and the lashes.
6. Scale everything down to 1000×1000 at the end.

Save `tonal-base` losslessly and masks at quality 97, with RGB 0 where alpha is 0.

### Eye cutouts

- Keep the whole upper lid, all lashes and the small lower lashes. Leave out skin, hair, eyebrows and lid creases. The lower edge must not be straight or cut off.
- Skin under the lash tips and at the inner corner can't be seen on pale faces, but it turns into white wedges and specks on Sana (brown) and Flare (tan). End the white where the eye ends, let only the lash continue, and remove the skin's share from partly covered edge pixels.
- If hair covers part of an eye, use the other eye mirrored, or rebuild the covered part from it.
- `python scripts/show-eyes.py <id> <out.png>` shows the cutouts on several skin colors, with lines at `xLeft`, `xRight` and `y`.
- To test the cutout and its values, put the talent's own features back on the clean portrait: `node scripts/render-fusions/main.ts <out folder> self:<id>`. They have to land on the original ones within 1 px.

### What gets colored

- **Colored:** all hair, colored clothing, gold and other colored metal, gems and colored accessories. White and black hair too.
- **Left original by default:** white clothing, black and almost black clothing, gray and silver metal, fur and white fluff, black lace, prints and small emblems. Black, gray and bone-colored horns stay too, such as Watame's horns and Fauna's antlers, but colored horns are recolored (La+, the red part of IRyS's).
- **White and black clothing and fur are decided per talent.** Leaving them original is the safe default, because fusions can look garish if everything is colored. How far a talent follows it varies: all of Watame's white and black clothes stay original, only the black ones do on Nerissa, and most of Raden's black clothes are colored.
- **Objects that usually have a specific color stay original,** even gold or brightly colored ones. Examples are yellow bells (Ayame, Mio, Miko, Tsuzuri) and the yellow mouse cheese on Bae's choker.
- **Colored parts of uncolored things are colored.** This is easy to miss. Examples are the light blue tips of Mela's black horns, the stripes on Mela's white tassels, the red hub of the steering wheel on Chihaya's choker, and the blue in Nerissa's horns. Go over every uncolored part and look for such spots.
- Dark fabric with a clear color of its own is colored, such as Vivi's brown head ribbons.
- **Eyebrows keep their lightness, and their color becomes the new hair color.** This goes for their whole length, across hair and on bare skin:
  - **Fully black** eyebrows stay black. Keep them in `tonal-base`, and leave them out of the hair's mask where they cross hair.
  - **Dark with a slight tint:** just as dark and just as slightly tinted, but in the new hair color.
  - **Clearly colored,** or gray like the talent's own gray hair (Botan): the new hair color, as light or dark as the eyebrow was.

  Tinted and colored eyebrows go into the hair's mask. On skin, the mask's alpha is the eyebrow's share of the pixel, and `tonal-base` has only skin there. Otherwise the original color shows through. Choose the mask's gray by the eyebrow's own lightness, not by its contrast to the hair. With the standard levels, 0 gives the palette's ink, which is almost black with a slight tint, and 45 a dark but clear hair color. Palettes differ in lightness, so check a donor with light hair (Gura) and one with strong color (Kiara).
- **Any of these rules can be overridden for a single talent,** case by case. If you can't tell, ask.

### Recolor masks

- A mask covers one region (main hair, a hair streak, a jacket, a ribbon). Opaque pixels replace `tonal-base` there.
- Masks are grayscale. Their gray values supply the shading, and `levels` are measured on them.
- When B is the body, B's mask *i* of a kind gets A's palette *i* of that kind, wrapping around if A has fewer palettes. Order masks and palettes from most to least important: `hair-0` is the main hair, `hair-1` a secondary color, and so on.
- Make each mask fit the standard levels, `[0, 45, 91, 128, 166, 210, 255]`, so that it needs no `levels`. Put its main tone at the 4th one: the median gray of its opaque pixels should be about 120 to 135. The main color of each palette belongs at the 4th step too. Otherwise colors come out too dark or too pale on fusions.
- The masks of Coco, Anya, Calli, Kiara, Ina and Gura have the lightness of the original art instead, with their own levels. Save them losslessly, because lossy compression shifts their colors. Fuwawa's masks have their own levels too, but not the lightness of the original art.
- Smooth the noise in a mask's gray, but not its drawn lines. Otherwise Kanata, Sana, Moona and Iofi show bright speckles as donors.
- Where an uncolored part meets a colored one, `tonal-base` must hold only the uncolored part's color, and the mask's alpha is the colored part's share of the pixel. Otherwise the original color shows as a rim.
- **Everywhere outside the masks, `tonal-base` must look exactly like `original`,** outlines included. A black outline between a colored and an uncolored part easily gets thicker, jagged or broken when the color is painted out. Leave such an outline uncolored and as wide as in the art, and color only the inside. `python scripts/compare-unmasked.py <id>` lists the places where the two differ. Look at each larger group enlarged.
- Removing a mask moves the later ones of its kind up a number, so those parts take A's next more important color. Check that they still look right.
- For two-tone hair, trace each thin streak that crosses into the other color as one smooth curve, and give its whole length to one mask. Masks made from color thresholds break such streaks into dashes, as they did on Shiori.
- Give a drawn outline between two masks to one of them along its whole length. If it switches between them, the edge looks like a zipper.
- For a part that fades from one color to another, such as Fauna's ribbon or Bijou's crystals, fade the alpha of the upper mask over the lower one, which stays opaque underneath.
- Masks are drawn in the order hair, body, etc, each from 0 up, so later masks cover earlier ones.
- Each mask file needs an entry in `second.masks`, in order. Without one it isn't drawn, and `show-masks.py` and `compare-unmasked.py` leave it out too. If a talent has no masks of a kind (Gura, Pekora and Gigi have no `etc`), leave that kind out.

### Mouth and nose blend images

Difference blending darkens the skin wherever the `sub` image is bright: a dark line on skin becomes a bright line in the `sub` image. Additive blending lightens the skin wherever the `add` image is bright, for highlights. Open mouths that need solid color use `mouth-cutout`.

A starting point for `sub` is `|original − base|` cropped around the feature, which gives back the original wherever the feature is darker than the skin:

```sh
magick original.webp base.webp -compose difference -composite -crop WxH+X+Y +repage mouth-blend-sub.webp
```

This is close to, but not exactly, what the existing files contain (tested on Gura and Fubuki's first version: average error 8–19 out of 255), so the author probably touched them up by hand.

Everything around the feature must be black, and soft shading must fade out to black. Leftover skin tone shows as a light rectangle on other faces, as it did with Lamy and Flare.

Crop the mouth and nose separately. Within each feature, apply the same crop to all layers. Keep the smallest rectangle enclosing every pixel where any blend RGB channel or cutout alpha exceeds 3 out of 255. The validator warns about leftover margins.

After cropping, subtract the left and top offsets from the original anchor in pixels, then divide by the new width and height to get `first` coordinates. Preserve the mouth's measured width in pixels by setting `first.mouth.width` to `oldValue * oldWidth / newWidth`. This also preserves the nose scale because the renderer scales both features from the mouth width.

## Data entry

Entries are TypeScript object literals, formatted with oxfmt like the rest of the code.

Where the entry sits in `talents.ts` sets its place in the dropdown and in up/down cycling. The order is by branch (Japan, DEV_IS, Indonesia, English), then roughly by generation.

`isDisabled: true`, at the top of an entry, keeps a talent out of the app but still includes it in tests and name previews, which is useful for unfinished work. The validator and the tests still check disabled talents, so they report their missing images.

The examples below are Gura's values.

### `name`

```ts
name: {
	last: "gawr",
	first: "gura",
	lastBefore: "gawr",
	lastAfter: "gawr",
	firstBefore: "gu",
	firstAfter: "ra"
},
```

`last` is the family name and `first` the given name. The app shows the family name first, even where hololive writes the given name first: Moona Hoshinova is `last: "hoshinova"`, `first: "moona"` and shows as "Hoshinova Moona". The only exception is La+, see [Name order](#name-order).

The app capitalizes the first letter of each part for display. Use lowercase for fusion pieces and preserve internal capitals in full names, as in `first: "iRyS"`. For a talent with a single name, set `last`, `lastBefore` and `lastAfter` to `""`, and keep the name's capitals in `firstAfter` (IRyS: `firstAfter: "RyS"`); see [Single names](#single-names). See [Names](#names) for how the parts combine.

### `first`: this talent as the donor (A)

Coordinates here are fractions (0–1) of the feature image's own width or height: a pixel position divided by that dimension.

| Field | Meaning |
|---|---|
| `mouth.x`, `mouth.y` | The point in the mouth image that lands on the face's center line, at the other talent's `mouth.y`. Usually the mouth's center. |
| `mouth.width` | How much of the mouth image's width counts as the mouth. It gets scaled to match the other talent's `mouth.width`. Roughly the width of the non-black area (Gura: 1.0, Haato: 0.977). A smaller value makes the mouth larger on other faces. The nose scales with it. |
| `mouth.layers` | Which mouth files exist: `"sub"`, `"add"` and `"cutout"`, in this order, such as `["sub", "add"]`. At least one. |
| `nose.x`, `nose.y` | The point in the nose image that lands on the center line, at the other talent's `nose.y`. Usually the center of the small dark spot, not of the shading around it. |
| `nose.hasAdd` | `true` if there's a `nose-add` file, otherwise left out. There's no flag for `nose-sub`, as every talent needs it. |
| `eyes.xLeft`, `eyes.xRight` | The eye's outer and inner corners in the eye image. These are **not** the image edges, since lashes stick out past the corners (Gura: 0.052 / 0.974; Ollie: 0.22 / 0.93). The inner corner is the one that gets positioned. |
| `eyes.y` | The vertical point in the eye image (usually the eye's middle) that lands at the other talent's `eyes.y`. |
| `eyes.areDifferent` | `true` if there's an `eye-right` file, otherwise left out. |
| `palettes.hair`, `palettes.body`, `palettes.etc` | Lists of seven colors each, from ink through highlights (see [Recoloring](#recoloring)). Each kind needs at least one. Palette *i* recolors the body's mask *i* of that kind, wrapping around. |

### `second`: this talent as the body (B)

Coordinates here are fractions of `base`'s width or height (`base` is 1000×1000, so pixel ÷ 1000).

| Field | Meaning |
|---|---|
| `faceCenterX` | X of the face's vertical center line. Mouth, nose and eyes are centered on it. |
| `chinY` | Y of the chin's tip. Only the check scripts use it. |
| `mouth.y`, `mouth.width` | Y of the mouth and the mouth's width. The donor's mouth is scaled to this width, and the nose with it. |
| `nose.y` | Y of the nose, at the center of the small dark spot. Flare's nose is a round shaded spot, so there it's the center of that. |
| `eyes.y` | Y of the eyes' middle. |
| `eyes.width` | One eye's width, outer to inner corner. |
| `eyes.faceCenterXToEyeDistance` | Distance from `faceCenterX` to an eye's inner corner. |
| `eyes.onlySide` | Optional, for faces with one eye hidden: `"left"` or `"right"` is the only eye that gets drawn. Marine uses `"right"`. |
| `rotation` | Optional head tilt in degrees. Negative values tilt counter-clockwise, as with Sora (−10.71), Haato (−1.6) and Towa (−2.25). Positive values tilt clockwise, as with Roboco (9). **Read [Tilted heads](#tilted-heads) before using this.** |
| `areEyesOnTop` | Optional. Draws the eyes after the masks instead of before (Coco). |
| `masks.hair`, `masks.body`, `masks.etc` | One entry per mask file `<kind>-N`, in order. An entry is usually just `{}`. It can have a `highlightLimit`, a `palette` and its own `levels` (see [Recoloring](#recoloring)). Leave out kinds with none. |

### Measuring

- **`second` values:** open `original` at 1000×1000 in an image editor. Read the pixel positions of the face's center line, the original mouth and nose, the chin's tip and the eye corners, then divide by 1000.
- **`first` values:** trim transparent margins before measuring. For two different eyes, use one crop that encloses all visible pixels from both files. Read positions inside each cropped feature image and divide by that image's width or height.
- **Eye corners:** measure the eye itself, not the lash tips. Measuring at the lash tips in `first.eyes` makes the talent's eyes too small on other faces. In `second.eyes` it makes other talents' eyes too big on this one.
- **Eye spacing:** correct eye corners can still leave a talent's eyes too far apart on other faces, because the irises sit differently in each eye. Compare the distance between the iris centers, divided by the height from the body's `eyes.y` to its chin tip. The median over all bodies is 0.91 to 0.97 for the 14 approved talents. Noel's was 1.05 and looked too wide. To move the eyes closer together without resizing them, lower `first.eyes.xLeft` and `xRight` by the same amount; raise both to move them apart. To make them smaller, lower `xLeft` and raise `xRight`. Long inner lashes make eyes look too close together even within that range, so Raden's and Nerissa's are at about 1.01.
- **Proportions:** `node scripts/face-proportions.ts <id>` compares the values with the range of the 14 approved talents and says what a value above or below it does. It measures in multiples of the height from the eyes to the chin tip, so it needs `second.chinY`. A value outside the range is a reason to look again, not proof of a mistake.
- Only the fractions matter, not the size you measured at. Some existing values are clean fractions of other sizes (Ollie's `faceCenterX` 0.49953… = 541/1083).
- Expect to adjust the values by eye afterwards. Many existing ones are round numbers (eye `xLeft` 0.12, 0.2) or have been tuned.
- **Tuning by eye:** in `pnpm dev`, add `&edit` to the URL (`?f=<other>&s=<id>&edit`) to open the talent editor. It has a slider and a number box for each position of the left pick's `first` and the right pick's `second`, and redraws as they change. Changes stay in the browser (localStorage) until reset. Click its title bar to collapse it, or drag the bar to move it off the fusion; it keeps its place and state across reloads. "Copy changes" copies them as lines like `gura.second.mouth.y: 0.5696252465483235 -> 0.572`, to apply to `talents.ts` (or to paste to an AI). Once `talents.ts` has a copied value, the page reloads and drops that change.

### Approved face values

The face values (eyes, mouth and nose in `first` and `second`) of the 14 talents added before December 2026 are approved. They are the baseline for good-looking faces, and `approvedIds` in [scripts/approved-talents.ts](../scripts/approved-talents.ts) lists them. Compare other talents' proportions with these 14 only, and don't change their values unless asked.

Fubuki, Pekora and Ame were remade from larger images on 2026-12-22. That changed their `first` values, because the feature images are new. Their `second` values are still the approved ones.

### Tilted heads

`rotation` turns the canvas around its **top-left corner** (0, 0), not around the face. Every `second` coordinate is then measured in that rotated frame. That's why Sora's `faceCenterX` is 0.38 even though her face is near the middle of the image.

To turn a point you measured on the image, (X, Y) in pixels, into rotated-frame values for rotation θ:

```
x = X·cos θ + Y·sin θ
y = −X·sin θ + Y·cos θ
```

Then divide by 1000. Check: Sora's mouth is at about (484.5, 517) on the image; with θ = −10.71° that gives (380, 598), which matches her `faceCenterX` 0.38 and `mouth.y` 0.598. In the code, [src/lib/face.ts](../src/lib/face.ts) turns between the two.

## Names

Code: [src/lib/name.ts](../src/lib/name.ts). For A + B, each part (last, first) is built like this:

1. Join A's `Before` with B's `After`. If A's piece ends with the letter B's piece starts with, drop one copy: Ina + Kiara: "ina" + "ara" gives "inara".
2. If the result equals either talent's original name, use A's `Before` plus B's full name instead: Pekora + Gura: "peko" + "ra" = "pekora", so "peko" + "gura" = "pekogura".
3. An entry in `customNames.ts`, keyed by `"<idA> <idB>"`, replaces both parts for that pair and order (`"calli kiara": {last: "morinashi", first: "clara"}`). `tsc` rejects a misspelled id. The parts are capitalized like generated names. To show them exactly as written, add `keepCase: true`: Gura + La+ is "a+ Sharknesss", with a lowercase "a".

To preview every name a new talent makes, in both orders (replace `gura`):

```sh
node scripts/print-names.ts gura
```

This needs Node 24 or later, which runs TypeScript directly. Without an id it prints every pair. Check the output for:

- **Doubled pieces.** Two names that start the same way trigger rule 2, which repeats that start. These are fine and stay: "Shirashiranui" (Fubuki + Flare), "Takatakanashi" (Lui + Kiara), "Shioshiori" (Shion + Shiori). Suisei and Moona got `customNames.ts` entries instead: "Machinova Suina" and "Novamachi Moosei", made from the ends of the two surnames.
- **Fusions that don't fuse.** If the other name already starts with A's `Before`, the fusion gives that name back unchanged. Aqua's `firstBefore` was "a", so Aqua + Aki gave "Aki"; with "aqu" it gives "Aquki".

### Single names

IRyS, Roboco and AZKi have a single name. When the single-name talent comes first, the fusion keeps the other talent's surname and fuses the given names as usual: IRyS + Gura = "Gawr Ira". When it comes second, the fusion is a single name too: Gura + IRyS = "GuRyS". Two single names always give a single name.

`firstAfter` keeps the talent's capitals, since it ends the fused name. `firstBefore` stays lowercase, so the fusion reads "Ira", not "IRa". Roboco is split into `firstBefore: "robo"` and `firstAfter: "boco"`, AZKi into `firstBefore: "az"` and `firstAfter: "ZKi"`.

### Name order

`last` holds the family name, also for talents whose names hololive writes given name first: Fuwawa Abyssgard is `last: "abyssgard"`, `first: "fuwawa"`. The ASOBI★MAWARI-TAI! names are assumed to be written family name first, because they are Japanese-style; this hasn't been checked.

Elizabeth Rose Bloodflame drops "Rose" completely, in her own name and in fusions, so the app shows her as "Bloodflame Elizabeth".

La+ Darknesss is the exception. Her entry has the parts swapped too (`last: "darknesss"`, `first: "la+"`), but `isFirstNameFirst: true` writes the first name first in her own name and in every pair with her, in both orders: "Lana Darkumo" (La+ + Sana), "Peko+ Usanesss" (Pekora + La+). Last name first gives "Darknesss La+" and "Usanesss Peko+", which sound wrong.

### Fuwawa and Mococo

The twins share the surname Abyssgard, so their generated fusions double it: "Abyssabyssgard". `customNames.ts` therefore has overrides for both orders with their duo name, in capitals and without a surname:

```ts
"fuwawa mococo": {last: "", first: "FUWAMOCO"},
"mococo fuwawa": {last: "", first: "MOCOFUWA"},
```

## Remaking a talent

A remake replaces the art of an existing talent, for example with a larger image. Unless something else is asked for, these stay as they are:

- the size and position of the body
- which parts are colored, and in which mask
- the palette values
- the images and values of the eyes, mouth and nose

## Verifying

1. `python scripts/validate-talent.py <id>` checks the files against the entry: missing or extra files, sizes, channels, matching sizes within a feature, grayscale masks. It needs Pillow and Node 24. Errors are real problems; warnings are judgment calls.
2. `pnpm test`. It finds mistakes in the entry that `tsc` can't, such as empty name parts or invalid colors. It also checks that the image files of every talent are exactly those its entry needs.
3. `pnpm dev` (Vite dev server, port 45346) and look at:
   - `?f=<id>&s=<id>`: the original portrait
   - `?f=<id>&s=<other>` with several others: the new talent's features and colors on other bodies
   - `?f=<other>&s=<id>`: other features and colors on the new body. Both eyebrows have to be there in full, as light or dark as in `original`, with their tint or color changed to the new hair color. Only fully black ones stay as they are.
   - `?f=<id>&s=<id>` and one fusion while you rub the head. The closed eyes of the headpat have to sit where the eyes were, behind hair and glasses.

   To see many pairs at once, render them to files:
   ```sh
   node scripts/render-fusions/main.ts <out folder> donors:<id> faces-on:<id> faces-of:<id>
   ```
   `faces-on` shows every other talent's features on this face, and `faces-of` this talent's features on every other face. The top of the script lists the other pictures. The script uses Playwright's Chromium if it is installed, otherwise Chrome or Edge.
4. To review layers side by side:
   ```sh
   cd static/images/talents/<id>
   magick montage -label '%f' original.webp base.webp hair-*.webp body-*.webp etc-*.webp -background '#888' -tile 4x -geometry 300x300+6+6 /path/to/sheet.png
   ```

5. Complete the mask coverage checks below, then run `pnpm build` from the repository root.

### Mask coverage checks

Run these checks before committing a new talent or a mask repair. **Check coverage and shading separately.** Even with full coverage, a few bright pixels from the neighboring material can turn into a white streak when recolored.

1. **Make a comparison sheet.** Include `original.webp`, a flat-color composite of the masks, and six final browser renders with Botan, Towa, Haato, Kiara, Aqua and Gura as donors. `donors:<id>` in `scripts/render-fusions/main.ts` makes the renders, and `python scripts/show-masks.py <id> <out folder>` the flat-color composite. By hand, open `?f=<donor>&s=<id>` and use the button that appears over the portrait: the new tab has the full 1000×1000, while the canvas on the page is only as large as it shows. Label each panel and keep it at 1000×1000. If a donor is the body itself, substitute another contrasting donor because a same-talent pair displays the original portrait.
2. **Inspect each browser render at native size.** Start with Botan. Her near-black and near-white colors expose shading errors. Check both dark fabric turning light and light fabric turning dark. Use Haato, Kiara and Aqua to spot color bleeding between adjacent materials. Use Gura's white hair to spot brown or yellow fringes where hair meets a dark part. Also inspect Towa at 2× and follow narrow stripes through seams and shadows. On Botan's body, the three right stripes must stay continuous through the waist without an extra stripe on the arm.
3. **Compare matching crops at 400% zoom** side by side with the original artwork. Follow individual strands across skin and clothing, then check collars, straps, zippers, fur, jewelry, ribbon loops, stitching and the outer silhouette. Go over the whole portrait this way, in tiles of at most 250×250 px, because a full view hides the defects. Look at 800% where a colored part meets an uncolored one. Look for broken contours, filled-in openings, exposed original colors, bright fringes, dark speckles and abrupt cuts. Preserve intentional trim and highlights.
4. **Check alpha coverage.** The flat-color panel shows each mask in its own color over the clean portrait, in draw order (`hair`, `body`, `etc`, lowest index first). `show-masks.py` also marks the places that the masks cover only partly. Two half-opaque layers leave a quarter of the base visible. Extend the underlying material beneath antialiased edges where needed. For intricate or overlapping details, trace each boundary with supersampled Bézier paths and downsample to 1000×1000. Color thresholds alone can break thin lines or merge adjacent shapes.
5. **Inspect shading independently of alpha.** View each mask's grayscale values with alpha disabled and follow the tones through partially covered edge pixels. If coverage is complete but a fringe remains, correct the affected material's edge tones and check the resize filter and `highlightLimit`. On IRyS, use Botan to check the bow, ribbon loops and star-shaped seams for stray white lines.
6. **Verify the fix in the browser.** Regenerate the sheet from the saved WebPs. Compare the same crops before and after at the same zoom, check neighboring details for new artifacts, and rerun the validator and tests. Resolve visible defects before committing.

## Pitfalls

- **Only the console names a missing image.** A 404 (a typo in a filename, a mask entry, mouth layer or flag without its file) stops the fusion from drawing. The portrait shows a "Try again" button, and the console says "Could not load" with the URL. The validator and `pnpm test` find such files. [src/lib/talentImages.ts](../src/lib/talentImages.ts) works out which files an entry needs.
- **Tilted heads use rotated coordinates.** See [Tilted heads](#tilted-heads).
- **Feature files must match in size.** `draw.ts` throws if a talent's mouth files, its nose files or its two eye files differ in size, or if its masks differ in size from `tonal-base`.
- **Eyes are placed by their inner corner**, the `xRight` side of the image, not by the image's center.
