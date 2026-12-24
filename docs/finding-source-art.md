# Source art for the remaining talents

Status as of 2026-12-24. The search is for official art that can become a 1000×1000 portrait for every talent not yet in the generator. The files are in `_ignore/remaining-renders/`, which is gitignored and exists only on the user's machine. Its `sources.txt` lists each file with its size and where it came from.

## Scope

The roster comes from [talent-list.md](talent-list.md). These are excluded:

- terminated talents: Yozora Mel, Hitomi Chris and Uruha Rushia
- hololive China and HOLOSTARS
- A-chan, who is staff and not on the list
- Mano Aloe, who won't be added (decided 2026-12-21), even though a usable file exists

Graduated and affiliate talents are included. When the search started, 20 talents were in the project and 59 remained. 42 of them have been added since then, and Aloe won't be. That leaves 16, all with usable art.

## What counts as usable

- **Size.** A 1000×1000 crop at native resolution has to show the head and torso, framed like `_ignore/polka.png` and `_ignore/botan.png`. In those, the head runs from the top of the hair to the chin and takes about 38% of the frame. So the source needs a head of roughly 380 px or more. Aki's head is about 440 px and was accepted. Official images with smaller heads work once they're enlarged. Crop tight to the top of the hair, with little padding above.
- **Pose.** Only a regular, neutral front view is usable. Dynamic poses, tilted heads, three-quarter views and hands on the face are all rejected.
- **Outfit.** Use the debut outfit, in its current version. Some defaults were redrawn, for example IRyS (IRyS 2.0), Flare (the chest cutout was removed) and Nene. Kaela's current default is the one on her official `pr-img_02`. The official talent page is the reference for the current version: `pr-img_01` is usually the default outfit, and `pr-img_02` is usually the same outfit as a neutral front view.
- **Official art only.** Fan art is not acceptable. Art by the talent's designer, the official site, official accounts and press releases counts.
- **Enlarged images.** The official `pr-img_02` files have heads of about 250–300 px. The user enlarges them 4×. A square of 2000–2640 px from the 8000×8000 result is then scaled down to 1000×1000. Prefer a larger original where one exists.
- **Format.** A transparent PNG is preferred. A white or plain background is acceptable.

## Status

### In the generator

All of these talents have been added, except Aloe. The files are in the root of `_ignore/remaining-renders/` unless a folder is given.

| Talent | File | Source |
| --- | --- | --- |
| Aki | aki.png | Danbooru 3931929 |
| Mano Aloe (won't be added) | aloe.png | `_ignore/sorted, unfiltered` |
| Aqua | aqua.png | `_ignore/sorted, unfiltered` |
| Ayame | ayame.jpg | `_ignore/sorted, unfiltered` |
| Bae | bae.png | crop of the official `pr-img_02` |
| Chloe | chloe uprezzed.png | `_ignore/sorted, unfiltered`, 1000×2618, enlarged 4× |
| Fauna | fauna.png | `_ignore/sorted, unfiltered` |
| Flare | flare.png | `_ignore/sorted, unfiltered`, revised costume |
| Iofi | iofi.png | `_ignore/sorted, unfiltered` |
| Iroha | iroha.png | old official site bust, 3226×3226, transparent |
| IRyS | irys.jpg | redjuice's IRyS 2.0 design sheet, 5287×3728 |
| Kanade | kanade.jpg | her pre-debut post on X, 1997×4096 |
| Kanata | kanata.png | `_ignore/sorted, unfiltered` |
| Lamy | lamy.png | Danbooru 4038107, old official site bust |
| La+ | laplus.png | `_ignore/sorted, unfiltered` |
| Lui | lui.png | `_ignore/sorted, unfiltered` |
| Matsuri | matsuri.png | `_ignore/sorted, unfiltered` |
| Mio | mio.jpg | Danbooru 3341438, designer's reveal art |
| Moona | moona.jpg | her debut post on X (via Danbooru 3859585) |
| Risu | risu.jpg | designer yatomi's reference sheet on X, 4096×2840 |
| Sana | sana.png | `_ignore/sorted, unfiltered` |
| Shion, Subaru, Noel, Marine, Watame, Luna, Zeta, Kaela, Kobo, Mumei, Shiori, Bijou, Nerissa, Elizabeth, Cecilia, Kronii, Fuwawa, Choco, Gigi, Raora, Mococo, Koyori | `_undersized/uprezzed/<id>_pr-img_02_4x_00001_.png` | official `pr-img_02`, enlarged 4× |

The eyes of IRyS, Aki, Bae and Risu were remade later from enlarged images: `irys base uprezzed 2026-12-22_092954_00001_.png` in the root, and `<id>-eyes-uprez.png` in `_undersized/uprezzed/` for the other three.

Seven talents from before the search were remade:

| Talent | File | Source |
| --- | --- | --- |
| Ame | `ame very highres.png` | 3836×8640, origin not recorded |
| Fubuki | `_ignore/Shirakami-Fubuki_pr-img_02 uprez.png` | official `pr-img_02`, enlarged to 8000×8000 |
| Haato | `_ignore/sorted, unfiltered/haato/haato.png` | 3992×3992, origin not recorded |
| Korone | `_ignore/sorted, unfiltered/korone/korone.PNG` | 1000×1000 with only 256 colors, origin not recorded; a larger image would add detail |
| Okayu | `_ignore/sorted, unfiltered/okayu/okayu.png` | 866×3008, origin not recorded |
| Pekora | `_ignore/pekora high res.jpg` | 3034×3906, origin not recorded |
| Sora | `_ignore/sorted, unfiltered/sora/sora.png` | 3600×3600, origin not recorded |

### Not in the generator yet

13 talents have an enlarged official front view in `_undersized/uprezzed/`, named `<id>_pr-img_02_4x_00001_.png`. For Mela, Sopia, Tsuzuri and Kyoko it is their `pr-img_01`, named `<id>_4x_00001_.png`.

- **Japan:** Mela, Sopia, Tsuzuri, Kyoko
- **DEV_IS:** Ao, Ririka, Raden, Hajime, Riona, Niko, Su, Chihaya, Vivi

Miko has a usable file too: `_ignore/sorted, unfiltered/miko/miko.png`, 1070×1070 and transparent, a neutral front bust in her current default outfit. It looks like a render of her 3D model, but it was accepted on 2026-12-24. Her hair nearly touches the top edge, so add space above it. It has not been enlarged yet.

AZKi's official `pr-img_01` is enlarged as `_undersized/uprezzed/azki uprez.png` (8000×8000). Her head is tilted by only about 3.5°, which `rotation` handles, and both eyes are visible. Her mouth is open, and one hand is raised beside her body.

Roboco's official `pr-img_01` is enlarged as `_undersized/uprezzed/roboco uprez 2026-12-24_174957_00001_.png` (8000×8000). Her head is tilted by about 7°, her mouth is open, and both index fingers touch her cheeks. She winks, so leave out `eye-right` and the app mirrors her open eye. Don't use her `pr-img_02`: one eye is covered there.

## Folder layout (`_ignore/remaining-renders/`)

| Location | Contents |
| --- | --- |
| root | The files listed above. |
| `_borderline/` | `bae.png`: reference sheet, front view head about 350 px, text labels next to the figure. |
| `_undersized/` | Too small as they are. `<id>.webp` or `<id>.png` is the official `pr-img_01` or a local file. `<id>_pr-img_02.*` is the official neutral front view. `koyori_sheet.jpg`, `iroha_sheet.jpg` and `gigi_sheet.png` are designer reference sheets with heads of about 305–310 px. |
| `_undersized/to be uprezzed/` | Copies of the files to enlarge. |
| `_undersized/uprezzed/` | The enlarged results. |

## Open items

1. **Alternate outfits.** Large neutral front views exist in outfits that are not the default: Choco's second outfit (1261×4096, Danbooru 3577181), Mumei's casual outfit (2000×3424, 7259985) and Shiori's red dress (2396×3000, 8707754). None was saved.
2. **Leads not yet followed.** These could give larger originals than the enlarged files:
   - The Wayback listing for `custom-images.strikinglycdn.com` (the old site's second CDN host) timed out. It may hold more old-site busts, for example holoX.
   - Designers' Pixiv originals can be larger than their X posts. Gigi's sheet is 6162×2400 on Pixiv against 4096×1595 on X. The other Justice designers (MEPHISTO, DSmile, Nekojira) and the Advent designers have not been checked on Pixiv.
   - The official hololive DEV_IS account on X may have posted the debut visuals at full size.
   - PR TIMES releases for Advent, Justice and FLOW GLOW have not been found.

## Sources

| Source | Notes |
| --- | --- |
| Official site (`hololive.hololivepro.com/en/talents/<slug>/`) | `pr-img_NN` images, mostly 2000×2000 WebP with the figure about 1850 px tall, so the head is about 250–300 px. Older full-size PNG uploads have been deleted (404), and the old PNGs that Wayback kept are smaller (Kronii's was 1000×1440). The WordPress media API (`?rest_route=/wp/v2/media`) answers but returns nothing. Use these for outfit reference. |
| Old official site (www.hololive.tv, hosted on Strikingly) | The CDN still serves originals: take an image URL from an archived page and drop the resize part, giving `https://user-images.strikinglycdn.com/res/hrscywv4p/image/upload/1369026/<name>`. To find names, use Wayback's CDX listing of that CDN path filtered on `1369026`, and the monthly snapshots of `/member` and `/memberold`. This gave Iroha's bust and one of Luna waving, which wasn't used; all other large busts there are talents already in the project, terminated talents or HOLOSTARS. The Japanese-named bust-ups (`…バストアップ…`) are only 800×800. |
| PR TIMES, Cover company 30268 (`prtimes.jp/main/html/rd/p/0000NNNNN.000030268.html`, originals at `prtimes.jp/i/30268/<NNN>/origin/<file>`) | ID gen 2 (319) had 4500×7848 originals, the source of reine.jpg. Council (478) has 720×720 busts only; the `resize` path is a smaller 650×650 copy. Small: 106, 196, 267, 562, 978 (ReGLOSS) and 1060. Release 1269 (ASOBI★MAWARI-TAI!) only has a large logo. The release list renders client-side, so find releases by web search. |
| Virtual YouTuber Fandom wiki | The API works; the image CDN returns 403 to scripts, so get files elsewhere. Each file page's wikitext has a `Source:` line, usually a post on X; follow it there. The talent page's "External links" section lists the talent's X account, and the infobox's `character_designer` field links the designer's. |
| X, through fxtwitter | `https://api.fxtwitter.com/<user>/status/<id>` returns a post's images with their original sizes, and `https://pbs.twimg.com/media/<id>.jpg?name=orig` serves them. Originals are capped at 4096 px on the long side. Talents' own debut and pre-debut posts are worth checking: Moona's and Kanade's were 4096 px tall, while Ririka's and Ao's were only 900×1200 and 1450×2048. |
| Danbooru API | Use only when the user allows it for the task. Needs a neutral User-Agent. Anonymous searches allow 2 tags. Useful searches: `source:*twitter.com/<account>/*` (and the `x.com` form) for a talent's or designer's own posts, `<character> <designer artist tag>`, and `<character> reference_sheet`. Find a designer's artist tag with `artists.json?search[url_matches]=*x.com/<handle>*`; the `twitter.com` form often finds nothing. Some posts are restricted and have no `file_url`. Many tall results are artbook scans from e-hentai, with paper texture. |
| Pixiv, fanbox | Designers sometimes post larger versions here than on X (Gigi's sheet on Pixiv, redjuice's IRyS sheets on fanbox). Reached through Danbooru's source links so far. |
| hololive.wiki (Hololive Fan Wiki) | Could not connect (TLS error). |

## Lessons

- Measure head size in a native-resolution crop. Thumbnails mislead: Aki was first estimated at 360 px and is about 440 px, and Moona's 1261×4096 file was wrongly rejected because it looked small as a thumbnail.
- Tall, narrow full-body files (about 1250×4096) usually pass. Files around 2800 px tall are close to the bar.
- Designer reference sheets pass when they are tall enough: Risu's (2840 px tall) and IRyS's (3728) do, while sheets around 1300–1800 px tall (ReGLOSS, ASOBI★MAWARI-TAI!, Justice on X) do not.
- `pr-img_02` is a neutral front view for most talents. An earlier note that Gigi, Cecilia, Raora, Riona and Niko had no neutral front view was wrong; it came from looking only at `pr-img_01`.
- Danbooru's "official art" tag mostly finds birthday, album and event art. Large default-outfit design art is rare outside the old official site, designers' sheets and talents' own debut posts.
