import {talents} from "../data/talents.ts";
import {calculateVariations} from "./util.ts";

export const paletteTypes = ["hair", "body", "etc"] as const;
export type PaletteType = (typeof paletteTypes)[number];
type ByPalette<T> = Partial<Record<PaletteType, T>>;

export interface TalentName {
	last: string;
	lastBefore: string;
	lastAfter: string;
	first: string;
	firstBefore: string;
	firstAfter: string;
	/** Writes the first name before the last name, in the talent's own name and in every fusion with them. */
	isFirstNameFirst?: boolean;
}

type Seven<T> = [T, T, T, T, T, T, T];

/** Seven colors, from ink through highlights. */
export type Palette = Seven<`#${string}`>;

/** One recolor mask of the body. */
export interface Mask {
	/** The body's lightness at each of the palette's seven colors, increasing from 0 to 255. */
	levels: [0, number, number, number, number, number, 255];
	/** For near-white materials: the fraction of contrast kept above the midtone. Defaults to 1. */
	highlightLimit?: number;
	/** An image to use instead of `<kind>-<i>`, such as Gura's generated `tonal-hair-1`. */
	file?: string;
	/** A fixed palette for a part that keeps its own color but lies over the eyes, such as the frame of Niko's glasses. */
	palette?: Palette;
}

/** Talent A's features in its own images and its colors, used when it is the first talent. */
export interface DrawFirst {
	eyes: {areDifferent: boolean; xLeft: number; xRight: number; y: number};
	mouth: {
		hasSub?: boolean;
		hasAdd?: boolean;
		hasCutout?: boolean;
		width: number;
		x: number;
		y: number;
	};
	nose: {hasSub: boolean; hasAdd?: boolean; x: number; y: number};
	/** Palette i of a kind recolors the body's mask i of that kind, wrapping around. */
	palettes: ByPalette<Palette[]>;
}

/** Talent B's face layout and recolor masks, used when it is the second talent. */
export interface DrawSecond {
	faceCenterX: number;
	rotation?: number;
	areEyesOnTop?: boolean;
	eyes: {
		faceCenterXToEyeDistance: number;
		sides: "both" | "left" | "right";
		width: number;
		y: number;
	};
	mouth: {width: number; y: number};
	nose: {y: number};
	/** Starts from `base` instead of `tonal-base`, desaturated under the masks. */
	reuseBase?: boolean;
	/** Takes each mask's shading from its own gray values instead of the clean portrait. */
	maskShading?: boolean;
	/** Drawn in the order hair, body, etc, each from 0 up. Leave out kinds with none. */
	masks: ByPalette<Mask[]>;
}

export interface Talent {
	enabled: boolean;
	name: TalentName;
	first: DrawFirst;
	second: DrawSecond;
}

export function getTalentById(id: string): Talent {
	const talent = talents[id];
	if (!talent) throw new Error("talent not found");
	return talent;
}

export function getTalentIdsAll(): string[] {
	return Object.keys(talents);
}

export function getTalentIdsEnabled(): string[] {
	return Object.entries(talents)
		.filter(([, talent]) => talent.enabled)
		.map(([id]) => id);
}

export function getTalentCountEnabled(): number {
	return getTalentIdsEnabled().length;
}

export function calculateTalentVariationsEnabled(): number {
	return calculateVariations(getTalentCountEnabled());
}

export function getTalentImageUrl(id: string, layer: string): string {
	return `images/talents/${id}/${layer}.webp`;
}
