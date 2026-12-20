import talentsJson from "../data/talents.json" with {type: "json"};
import {calculateVariations, getObjectLength} from "./util.ts";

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
}

/** Where talent A's features are in its own images, used when it is the first talent. */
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
}

/** Where things go on talent B's face, used when it is the second talent. */
export interface DrawSecond extends ByPalette<{count: number}> {
	faceCenterX: number;
	rotation?: number;
	areEyesOnTop?: boolean;
	/** "both", "left" or "right"; test/talent.test.ts checks the values. */
	eyes: {faceCenterXToEyeDistance: number; sides: string; width: number; y: number};
	mouth: {width: number; y: number};
	nose: {y: number};
	unitinu: {faceChinY: number; upAngle?: number; downPadding?: number; rightTrimTop?: number};
}

/** Seven colors per mask, from ink through highlights. */
export type Palette = string[][];

export interface Tonal extends ByPalette<Palette> {
	levels: ByPalette<number[][]>;
	highlightLimit?: ByPalette<number[]>;
	maskShading?: boolean;
	masks?: string[];
	reuseBase?: boolean;
}

export interface Talent {
	id: string;
	enabled: boolean;
	name: TalentName;
	draw: {first: DrawFirst; second: DrawSecond; tonal: Tonal};
}

// The annotation makes `tsc` check every entry of talents.json against Talent.
const talents: Record<string, Talent> = talentsJson;

export function getTalentById(id: string): Talent {
	const talent = talents[id];
	if (!talent) throw new Error("talent not found");
	return talent;
}

export function getTalentIdsAll(): string[] {
	return Object.keys(talents);
}

export function getTalentCountAll(): number {
	return getObjectLength(talents);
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

export function calculateTalentVariationsAll(): number {
	return calculateVariations(getTalentCountAll());
}

export function getTalentImageUrl(id: string, layer: string): string {
	return `images/talents/${id}/${layer}.webp`;
}
