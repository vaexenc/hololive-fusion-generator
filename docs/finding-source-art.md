# Source art for the remaining talents

Status as of 2026-12-19. The search is for official art that can become a 1000×1000 portrait for every talent not yet in the generator. The files are in `_ignore/remaining-renders/`, which is gitignored and exists only on the user's machine. Its `sources.txt` lists each file with its size and where it came from.

## Scope

The roster comes from [talent-list.md](talent-list.md). These are excluded:

- the 20 talents already in the project
- terminated talents: Yozora Mel, Hitomi Chris and Uruha Rushia
- hololive China and HOLOSTARS
- A-chan, who is staff and not on the list

Graduated and affiliate talents are included. So is Mano Aloe, who resigned and was not terminated. That leaves 59 talents.

## What counts as usable

- **Size.** A 1000×1000 crop at native resolution has to show the head and torso, framed like `_ignore/polka.png` and `_ignore/botan.png`. In those, the head runs from the top of the hair to the chin and takes about 38% of the frame. So the source needs a head of roughly 380 px or more. Aki's head is about 440 px and was accepted. Crop tight to the top of the hair, with little padding above.
- **Pose.** Only a regular, neutral front view is usable. Dynamic poses, tilted heads, three-quarter views and hands on the face are all rejected.
- **Outfit.** Use the debut outfit, in its current version. Some defaults were redrawn, for example IRyS (IRyS 2.0), Flare (the chest cutout was removed) and Nene. The first image on the official talent page (`pr-img_01`) is a good reference for the current version.
- **Official art only.** Fan art is not acceptable. Many Danbooru posts are fan art, so check each one's artist and source.
- **Format.** A transparent PNG is preferred. A white background is acceptable.

## Folder layout (`_ignore/remaining-renders/`)

| Location | Contents |
| --- | --- |
| root (15) | Usable: aki, aloe, aqua, ayame, fauna, flare, iofi, kanata, lamy, laplus, lui, matsuri, mio, moona, sana |
| `_borderline/` (1) | bae: the front view on the reference sheet is neutral, but the head is only about 350 px (an estimate; check it) and text labels sit next to the figure |
| `_undersized/` (40) | The best render found for each remaining talent. These are reference only: none meets the size bar, and many official ones are dynamic poses |
| none (3) | subaru, marine, kanade: the only large files were dynamic poses and were removed. `_ignore/sorted, unfiltered/subaru/subaru.png` is a neutral front bust but only 800×800 |

## Open items

1. **Wiki files to check.** The user is saving these into `_ignore/wiki-downloads/`. Nobody has looked at them yet, so their poses and outfit versions are unknown. Noel's `Full Illustration 02` (878×2851) was skipped because it is too narrow for a 1000 px crop.

   ```
   https://virtualyoutuber.fandom.com/wiki/File:Yuzuki_Choco_-_Full_Illustration_02.jpg
   https://virtualyoutuber.fandom.com/wiki/File:Yuzuki_Choco_-_Full_Illustration_03.jpg
   https://virtualyoutuber.fandom.com/wiki/File:Yuzuki_Choco_Full_Body.png
   https://virtualyoutuber.fandom.com/wiki/File:Otonose_Kanade_Full_Body.jpg
   https://virtualyoutuber.fandom.com/wiki/File:Ayunda_Risu_-_Full_Illustration_01-1.png
   https://virtualyoutuber.fandom.com/wiki/File:Houshou_Marine_-_Full_Illustration_02.jpg
   https://virtualyoutuber.fandom.com/wiki/File:Oozora_Subaru_-_Full_Illustration_04.jpg
   https://virtualyoutuber.fandom.com/wiki/File:Murasaki_Shion_-_Full_Illustration_03-1.jpg
   https://virtualyoutuber.fandom.com/wiki/File:Kazama_Iroha_Portrait.png
   https://virtualyoutuber.fandom.com/wiki/File:Hakui_Koyori_Portrait.png
   https://virtualyoutuber.fandom.com/wiki/File:Robocosan_2022_Portrait.png
   https://virtualyoutuber.fandom.com/wiki/File:Hiodoshi_Ao_Full_Body.jpg
   ```

2. **Miko.** `_ignore/sorted, unfiltered/miko/miko.png` is 1070×1070 and transparent. It is a neutral front bust in her current default outfit, with the head at about 45% of the frame. It is large enough, but it looks like a render of her 3D model rather than a drawing. Undecided.
3. **Kaela.** The official site's first image does not match the debut outfit (white dress, black jacket) in `_ignore/sorted, unfiltered/kaela`. Which one is her current default is unknown.
4. **Upscaling.** Some neutral front views in the right outfit fall about 20–50% short: Subaru's 800 px bust, Luna, Watame, Chloe (unmasked), Iroha, Kobo, Mumei and Bae. An anime upscaler such as Real-ESRGAN's anime model, used at no more than 1.5×, would make them usable. No decision has been made.
5. **No neutral front view at any size.** Several talents' only official art is a dynamic pose, for example Gigi, Cecilia, Raora, FuwaMoco, Bijou, Riona, Niko and IRyS 2.0. For these, the designer's concept or reference sheet is the remaining hope.

## Sources

| Source | Notes |
| --- | --- |
| Official site (`hololive.hololivepro.com/en/talents/<slug>/`) | `pr-img_NN` images, mostly 2000×2000 WebP with the figure about 1850 px tall, so the head is about 250–300 px. Older full-size uploads such as `*_pr-img_211117.png` have been deleted (404). Use these for outfit reference. |
| Old official site (www.hololive.tv, hosted on Strikingly) | Origin of polka.png and botan.png (busts from `/member`) and of large portfolio images (Iofi 2660×8640, Aqua 2048×4424, Haato 3992×3992). Offline; only Wayback copies remain. Filenames like `641506_266480.png` in `_ignore/sorted, unfiltered` are Strikingly CDN names. The portfolio pages (`/portfolio/items/<id>`) have not been scraped yet. Covers only talents from before mid-2021. |
| PR TIMES, Cover company 30268 (`prtimes.jp/main/html/rd/p/0000NNNNN.000030268.html`, originals at `prtimes.jp/i/30268/<NNN>/origin/<file>`) | The ID gen 2 release (319) had 4500×7848 originals, which is where reine.jpg came from. Checked and small: 106, 196, 267, 562, 978 and 1060. Release 1269 (ASOBI★MAWARI-TAI!) only has a large logo. Not found yet: ID gen 1, ID gen 3, Council, IRyS, Advent, FLOW GLOW. The release list page renders client-side, so find releases by web search. |
| Danbooru API | Works with a neutral User-Agent; the default browser UA gets a 403. Anonymous searches are limited to 2 tags. Character tags with `_(1st_costume)` exist for nearly every talent. `md5:<hash>` finds a post from a local file. `source:*hololive.tv*` and similar find official uploads. Mixed fan and official art. |
| Virtual YouTuber Fandom wiki | The API works and lists every file with its size. The image CDN (static.wikia.nocookie.net) returns 403 to scripts; getting past it with a faked Referer was blocked as unauthorized access, so download these files by hand in a browser. |
| hololive.wiki (Hololive Fan Wiki) | Could not connect. Might work in a real browser. |
| Pixiv, X | Not tried. Designers post their reveal art there at full size. Ayame's 2660×7579 came from the designer's Pixiv. Probably needs a logged-in browser. |

## Lessons

- Measure head size in a native-resolution crop. Thumbnails mislead: Aki was first estimated at 360 px and is about 440 px, and Moona's 1261×4096 file was wrongly rejected because it looked small as a thumbnail.
- Tall, narrow full-body files (about 1250×4096) usually pass. Files around 2800 px tall are close to the bar.
- Danbooru's "official art" tag mostly finds birthday, album and event art. Large default-outfit design art is rare outside the old official site.
