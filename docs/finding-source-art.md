# Finding source art

Where to find official art that can become a 1000×1000 portrait, and what makes it usable. It helps with new talents and with remakes. As of 2026-12-25, every talent in the scope below is in the generator.

The source art isn't in the repository, so you have to get it yourself.

## Scope

The roster comes from the [official talent page](https://hololive.hololivepro.com/en/talents/).

Graduated and affiliate talents are included. hololive's announcers (holoAN) and staff aren't.

## What counts as usable

- **Size.** A 1000×1000 crop at native resolution has to show the head and torso, framed like the existing portraits (see [Framing](adding-a-talent.md#framing)). The head, from the top of the hair to the chin, usually takes up 40 to 50% of the frame. So the source needs a head of roughly 400 px or more. Aki's head is about 440 px and was accepted. Official images with smaller heads work once they're enlarged. Leave little space above the hair.
- **Pose.** Only a regular, neutral front view is usable. Dynamic poses, tilted heads, three-quarter views and hands on the face are all rejected.
- **Outfit.** Use the debut outfit, in its current version. Some defaults were redrawn, for example IRyS (IRyS 2.0), Flare (the chest cutout was removed) and Nene. Kaela's current default is the one on her official `pr-img_02`. The official talent page is the reference for the current version: `pr-img_01` is usually the default outfit, and `pr-img_02` is usually the same outfit as a neutral front view.
- **Official art only.** Fan art is not acceptable. Art by the talent's designer, the official site, official accounts and press releases counts.
- **Enlarged images.** The official `pr-img_02` files have heads of about 250–300 px. Enlarge them with an image upscaler until the square you crop is at least 2000 px wide, the size of the [detail image](adding-a-talent.md#making-the-layers), then scale the square down to 1000×1000. The existing portraits used 4×, which gave squares of 2000–2640 px, but other factors work too. Upscalers damage small details, so compare the result with the official image. Repairs need the user's approval first (see [Making the layers](adding-a-talent.md#making-the-layers)). Prefer a larger original where one exists.
- **Format.** A transparent PNG is preferred. A white or plain background is acceptable.

## Where the current portraits come from

| Talent | Source |
| --- | --- |
| Ao, Bijou, Cecilia, Chihaya, Choco, Elizabeth, Fubuki, Fuwawa, Gigi, Hajime, Kaela, Kobo, Koyori, Kronii, Luna, Marine, Mococo, Mumei, Nerissa, Niko, Noel, Raden, Raora, Riona, Ririka, Shion, Shiori, Su, Subaru, Vivi, Watame, Zeta | official `pr-img_02`, enlarged 4× |
| AZKi, Kyoko, Mela, Roboco, Sopia, Tsuzuri | official `pr-img_01`, enlarged 4× |
| Bae | official `pr-img_02`, cropped |
| Aki | Danbooru 3931929 |
| Iroha | bust from the old official site, 3226×3226, transparent |
| IRyS | redjuice's IRyS 2.0 design sheet, 5287×3728 |
| Kanade | the talent's pre-debut post on X, 1997×4096 |
| Lamy | Danbooru 4038107, bust from the old official site |
| Mio | Danbooru 3341438, the designer's reveal art |
| Moona | the talent's debut post on X (via Danbooru 3859585) |
| Reine | PR TIMES release 319 |
| Risu | designer yatomi's reference sheet on X, 4096×2840 |

The origin of the others wasn't recorded. Korone's art was only 1000×1000 with 256 colors, so a larger image would add detail.

## Open items

1. **Alternate outfits.** Large neutral front views exist in outfits that are not the default: Choco's second outfit (1261×4096, Danbooru 3577181), Mumei's casual outfit (2000×3424, 7259985) and Shiori's red dress (2396×3000, 8707754).
2. **Leads not yet followed.** These could give larger originals than the enlarged files:
   - The Wayback listing for `custom-images.strikinglycdn.com` (the old site's second CDN host) timed out. It may hold more old-site busts, for example holoX.
   - Designers' Pixiv originals can be larger than their X posts. Gigi's sheet is 6162×2400 on Pixiv against 4096×1595 on X. The other Justice designers (MEPHISTO, DSmile, Nekojira) and the Advent designers have not been checked on Pixiv.
   - The official hololive DEV_IS account on X may have posted the debut visuals at full size.
   - PR TIMES releases for Advent, Justice and FLOW GLOW have not been found.

## Sources

| Source | Notes |
| --- | --- |
| Official site (`hololive.hololivepro.com/en/talents/<slug>/`) | `pr-img_NN` images, mostly 2000×2000 WebP with the figure about 1850 px tall, so the head is about 250–300 px. Older full-size PNG uploads have been deleted (404), and the old PNGs that Wayback kept are smaller (Kronii's was 1000×1440). The WordPress media API (`?rest_route=/wp/v2/media`) answers but returns nothing. Use these for outfit reference. |
| Old official site (www.hololive.tv, hosted on Strikingly) | The CDN still serves originals: take an image URL from an archived page and drop the resize part, giving `https://user-images.strikinglycdn.com/res/hrscywv4p/image/upload/1369026/<name>`. To find names, use Wayback's CDX listing of that CDN path filtered on `1369026`, and the monthly snapshots of `/member` and `/memberold`. This gave Iroha's bust and one of Luna waving, which wasn't used; none of the other large busts there are needed. The Japanese-named bust-ups (`…バストアップ…`) are only 800×800. |
| PR TIMES, Cover company 30268 (`prtimes.jp/main/html/rd/p/0000NNNNN.000030268.html`, originals at `prtimes.jp/i/30268/<NNN>/origin/<file>`) | ID gen 2 (319) had 4500×7848 originals, the source of Reine's portrait. Council (478) has 720×720 busts only; the `resize` path is a smaller 650×650 copy. Small: 106, 196, 267, 562, 978 (ReGLOSS) and 1060. Release 1269 (ASOBI★MAWARI-TAI!) only has a large logo. The release list renders client-side, so find releases by web search. |
| Virtual YouTuber Fandom wiki | The API works; the image CDN returns 403 to scripts, so get files elsewhere. Each file page's wikitext has a `Source:` line, usually a post on X; follow it there. The talent page's "External links" section lists the talent's X account, and the infobox's `character_designer` field links the designer's. |
| X, through fxtwitter | `https://api.fxtwitter.com/<user>/status/<id>` returns a post's images with their original sizes, and `https://pbs.twimg.com/media/<id>.jpg?name=orig` serves them. Originals are capped at 4096 px on the long side. Talents' own debut and pre-debut posts are worth checking: Moona's and Kanade's were 4096 px tall, while Ririka's and Ao's were only 900×1200 and 1450×2048. |
| Danbooru API | Use only when the user allows it for the task. Needs a neutral User-Agent. Anonymous searches allow 2 tags. Useful searches: `source:*twitter.com/<account>/*` (and the `x.com` form) for a talent's or designer's own posts, `<character> <designer artist tag>`, and `<character> reference_sheet`. Find a designer's artist tag with `artists.json?search[url_matches]=*x.com/<handle>*`; the `twitter.com` form often finds nothing. Some posts are restricted and have no `file_url`. Many tall results are artbook scans from e-hentai, with paper texture. |
| Pixiv, fanbox | Designers sometimes post larger versions here than on X (Gigi's sheet on Pixiv, redjuice's IRyS sheets on fanbox). Reached through Danbooru's source links so far. |
| hololive.wiki (Hololive Fan Wiki) | Could not connect (TLS error). |

## Lessons

- Measure head size in a native-resolution crop. Thumbnails mislead: Aki was first estimated at 360 px and is about 440 px, and Moona's 1261×4096 file was wrongly rejected because it looked small as a thumbnail.
- Tall, narrow full-body files (about 1250×4096) usually pass. Files around 2800 px tall are close to the bar.
- Designer reference sheets pass when they are tall enough: Risu's (2840 px tall) and IRyS's (3728) do, while sheets around 1300–1800 px tall (ReGLOSS, ASOBI★MAWARI-TAI!, Justice on X) do not.
- `pr-img_02` is a neutral front view for most talents, even where `pr-img_01` isn't, as with Gigi, Cecilia, Raora, Riona and Niko. Check both before ruling out the official images.
- Danbooru's "official art" tag mostly finds birthday, album and event art. Large default-outfit design art is rare outside the old official site, designers' sheets and talents' own debut posts.
