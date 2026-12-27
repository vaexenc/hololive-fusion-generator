import type {TalentId} from "../data/talents.ts";
import {getEyeSides, type FaceSide} from "./face.ts";
import {getTalentById, type Mask, type Palette} from "./talent.ts";
import {getBodyImages, getFeatureImages, getTalentImageUrl, type MouthImage, type NoseImage} from "./talentImages.ts";

/** An image of a feature, and how it blends into the face. */
export interface FeatureLayer {
	url: string;
	blend: GlobalCompositeOperation;
}

/** The images that a fusion draws. The layers of a feature are in drawing order, as their blending doesn't commute. */
export interface FusionPlan {
	tonalBase: string;
	mouth: FeatureLayer[];
	nose: FeatureLayer[];
	/** One for each side of the face that shows an eye. */
	eyes: {side: FaceSide; url: string}[];
	/** In drawing order, each with the colors it gets. */
	masks: {url: string; mask: Mask; palette: Palette}[];
}

const blends: Record<MouthImage | NoseImage, GlobalCompositeOperation> = {
	"mouth-blend-sub": "difference",
	"mouth-blend-add": "lighter",
	"mouth-cutout": "source-over",
	"nose-add": "lighter",
	"nose-sub": "difference",
};

/** Plans the fusion of id1's features onto id2's body. */
export function planFusion(id1: TalentId, id2: TalentId): FusionPlan {
	const {mouth, nose, eyes} = getFeatureImages(id1);
	const {tonalBase, masks} = getBodyImages(id2);
	const {palettes} = getTalentById(id1).first;
	const planLayer = (name: MouthImage | NoseImage) => ({url: getTalentImageUrl(id1, name), blend: blends[name]});
	return {
		tonalBase: getTalentImageUrl(id2, tonalBase),
		mouth: mouth.map(planLayer),
		nose: nose.map(planLayer),
		eyes: getEyeSides(getTalentById(id2).second).map((side) => ({side, url: getTalentImageUrl(id1, eyes[side])})),
		masks: masks.map(({name, type, i, mask}) => ({
			url: getTalentImageUrl(id2, name),
			mask,
			palette: mask.palette ?? palettes[type][i % palettes[type].length],
		})),
	};
}

export function getPlanUrls({tonalBase, mouth, nose, eyes, masks}: FusionPlan): string[] {
	return [tonalBase, ...[...mouth, ...nose, ...eyes, ...masks].map(({url}) => url)];
}
