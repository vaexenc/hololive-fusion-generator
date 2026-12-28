# Brief for one talent

The steps for adding one talent, from source art to one commit. It is written for whoever makes the talent, person or AI agent. [adding-a-talent.md](adding-a-talent.md) has the rules and explains every file and field. This page only says what to do and in which order.

## What you need to start

- The talent's id and name pieces
- The source art. It isn't in the repository. [finding-source-art.md](finding-source-art.md) says what is usable.
- The crop: which square of the art becomes the portrait (see [Framing](adding-a-talent.md#framing))
- A list of the parts that get colored, each with its mask

If you coordinate several talents, prepare these four things for each one, and show the crops before the mask work starts.

## Where to work

- Use your own branch, `add-<id>`, and your own worktree if several talents are made at once. Run `pnpm install` in it. Never share `node_modules` between worktrees.
- Put scripts, previews and other scratch files into `_ignore/`. It is gitignored and empty in a fresh clone, so nothing in the repository may depend on it. Check pictures that others should see have to be handed over separately.
- Change only `static/images/talents/<id>/` and the talent's entry in `src/data/talents.ts`. When several talents are made at once, the coordinator updates the counts, lists and docs. `talents.ts` has no comments, and it stays that way.

## Steps

1. Read [adding-a-talent.md](adding-a-talent.md) completely, and look at the images and the entry of one finished talent with similar hair or clothing. Raden has two very different hair colors, Ririka has hair that fades into another color, Bijou has glassy parts and Niko has glasses over the eyes.
2. Crop the art and look for damage from enlarging. Show the user what you want to repair, through the coordinator if there is one, and repair only what they approve ([Making the layers](adding-a-talent.md#making-the-layers)).
3. Make the clean portrait, the [eye cutouts](adding-a-talent.md#eye-cutouts), and the [mouth and nose images](adding-a-talent.md#mouth-and-nose-blend-images).
4. Measure the face values, then run `node scripts/face-proportions.ts <id>`. It compares them with the 14 approved talents. A value outside their range is a reason to look again, not proof of a mistake.
5. Make the masks ([What gets colored](adding-a-talent.md#what-gets-colored), [Recolor masks](adding-a-talent.md#recolor-masks)). The places where a colored part meets an uncolored one are the hard part.
6. Pick the palettes from the talent's own art, the most important color first. Look at them on several other bodies: the talent should be recognizable by color. A body palette may hold white, black or a color just below the crop.
7. Run `node scripts/print-names.ts <id>` and read all the names.
8. Look at the result as described below, fix what you find, and look again. Expect several rounds.

## Mistakes that came up again and again

- Details of the art repaired, redrawn or removed without asking first
- Eye corners measured at the lash tips instead of the eye
- Skin left in the eye cutout or around the mouth and nose
- A nose placed by its shading instead of its small dark spot
- Mouths that are too large, too small or too high
- Light patches where the eyes, mouth or nose were painted out
- A rim of the original color where a colored part meets an uncolored one
- Black outlines that got thicker, jagged or broken next to an uncolored part
- Hair streaks and outlines that switch between two masks and look like dashes or a zipper
- Small colored spots on uncolored parts that were left out of the masks

## Done means

1. You did every check under [Verifying](adding-a-talent.md#verifying) and [Mask coverage checks](adding-a-talent.md#mask-coverage-checks) by looking at the pictures, also on Sana, Flare and Kanata.
2. You compared `original.webp` with the plain crop of the source art, scaled to the same size and put on white. They are the same, apart from compression noise and the repairs that the user approved.
3. These pass: `python scripts/validate-talent.py <id>`, `pnpm fmt:check`, `pnpm lint`, `pnpm test` and `pnpm build`.
4. There is one commit, `create <id>`, with nothing but a subject line.
5. Your report names the masks and what each covers, unclear cases and how you decided them, the approved repairs in the art, damage that you left, face values outside the approved range, odd names, every flaw you still see, and every check you skipped.

Someone else then looks at the result enlarged, next to the original, before it is merged. The person who made it stops seeing the flaws.
