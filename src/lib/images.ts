// The names of a talent's image files in static/images/talents/<id>/, without ".webp". docs/adding-a-talent.md#images
// describes the images.
import type {TalentId} from "../data/talents.ts";
import {getTalentById, paletteTypes, type Mask, type PaletteType} from "./talent.ts";

export type MouthImage = "mouth-blend-sub" | "mouth-blend-add" | "mouth-cutout";
export type NoseImage = "nose-add" | "nose-sub";
type EyeImage = "eye-left" | "eye-right";
type MaskImage = `${PaletteType}-${number}`;
export type TalentImage =
	| "original"
	| "base"
	| "medium"
	| "small"
	| "tonal-base"
	| MouthImage
	| NoseImage
	| EyeImage
	| MaskImage;

export interface FeatureImages {
	/** In drawing order, like the nose's. */
	mouth: MouthImage[];
	nose: NoseImage[];
	/** Each side of the face has an image, which can be the same one. */
	eyes: {left: EyeImage; right: EyeImage};
}

export interface BodyImages {
	base: "tonal-base";
	/** In drawing order. */
	masks: {name: MaskImage; type: PaletteType; i: number; mask: Mask}[];
}

/** The images that a fusion takes from its first talent. */
export function getFeatureImages(id: TalentId): FeatureImages {
	const {mouth, nose, eyes} = getTalentById(id).first;
	const images: FeatureImages = {
		mouth: [],
		nose: nose.hasAdd ? ["nose-add", "nose-sub"] : ["nose-sub"],
		eyes: {left: "eye-left", right: eyes.areDifferent ? "eye-right" : "eye-left"},
	};
	if (mouth.hasSub) images.mouth.push("mouth-blend-sub");
	if (mouth.hasAdd) images.mouth.push("mouth-blend-add");
	if (mouth.hasCutout) images.mouth.push("mouth-cutout");
	return images;
}

/** The images that a fusion takes from its second talent. */
export function getBodyImages(id: TalentId): BodyImages {
	const {masks} = getTalentById(id).second;
	return {
		base: "tonal-base",
		masks: paletteTypes.flatMap((type) =>
			(masks[type] ?? []).map((mask, i) => ({name: `${type}-${i}` as const, type, i, mask})),
		),
	};
}

/** Every image that a talent has to have. */
export function getImageNames(id: TalentId): TalentImage[] {
	const {mouth, nose, eyes} = getFeatureImages(id);
	const {base, masks} = getBodyImages(id);
	const names: TalentImage[] = ["original", "base", "medium", "small", base, ...masks.map(({name}) => name)];
	return [...new Set([...names, ...mouth, ...nose, eyes.left, eyes.right])];
}

export function getTalentImageUrl(id: TalentId, name: TalentImage): string {
	return `images/talents/${id}/${name}.webp`;
}
