import {talents, type TalentId} from "../data/talents.ts";

export const paletteTypes = ["hair", "body", "etc"] as const;
export type PaletteType = (typeof paletteTypes)[number];

export interface TalentName {
	last: string;
	lastBefore: string;
	lastAfter: string;
	first: string;
	firstBefore: string;
	firstAfter: string;
	/** Writes the first name before the last name, in the talent's own name and in every fusion with them. */
	isFirstNameFirst?: true;
}

type Seven<T> = [T, T, T, T, T, T, T];

/** Seven colors, from ink through highlights. */
export type Palette = Seven<`#${string}`>;

/** The mask's lightness at each of a palette's seven colors, increasing from 0 to 255. */
export type Levels = [0, number, number, number, number, number, 255];

/** One recolor mask of the body. */
export interface Mask {
	/** Only for masks that don't fit the `standardLevels`. */
	levels?: Levels;
	/** For near-white materials: the fraction of contrast kept above the midtone. Defaults to 1. */
	highlightLimit?: number;
	/** A fixed palette for a part that keeps its own color but lies over the eyes, such as the frame of Niko's glasses. */
	palette?: Palette;
}

/** The kinds of mouth image a talent has: at least one, in drawing order. */
export type MouthLayers =
	| ["sub"]
	| ["add"]
	| ["cutout"]
	| ["sub", "add"]
	| ["sub", "cutout"]
	| ["add", "cutout"]
	| ["sub", "add", "cutout"];

/** Talent A's features in its own images and its colors, used when it is the first talent. */
export interface DrawFirst {
	eyes: {areDifferent?: true; xLeft: number; xRight: number; y: number};
	mouth: {layers: MouthLayers; width: number; x: number; y: number};
	nose: {hasAdd?: true; x: number; y: number};
	/** Palette i of a kind recolors the body's mask i of that kind, wrapping around. */
	palettes: Record<PaletteType, Palette[]>;
}

/** Talent B's face layout and recolor masks, used when it is the second talent. */
export interface DrawSecond {
	faceCenterX: number;
	/** The tip of the chin. Only the check scripts use it. */
	chinY: number;
	rotation?: number;
	areEyesOnTop?: true;
	eyes: {
		faceCenterXToEyeDistance: number;
		/** For a face that shows only one eye. */
		onlySide?: "left" | "right";
		width: number;
		y: number;
	};
	mouth: {width: number; y: number};
	nose: {y: number};
	/** Drawn in the order hair, body, etc, each from 0 up. Leave out kinds with none. */
	masks: Partial<Record<PaletteType, Mask[]>>;
}

export interface Talent {
	/** Keeps the talent out of the app, but not out of the tests and scripts. */
	isDisabled?: true;
	name: TalentName;
	first: DrawFirst;
	second: DrawSecond;
}

/** Checks an id that comes from outside, such as a script's arguments. */
export function isTalentId(id: string): id is TalentId {
	return Object.hasOwn(talents, id);
}

export function getTalentById(id: TalentId): Talent {
	return talents[id];
}

const listeners = new Set<() => void>();

/** Calls `listener` whenever talents are replaced, until the returned function is called. */
export function subscribeToTalents(listener: () => void): () => void {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

/**
 * Puts other data in the place of these talents' data. Talents are only ever replaced, never changed in place, so
 * whatever was made from a talent is up to date for as long as `getTalentById()` returns the same object.
 */
export function replaceTalents(replacements: Partial<Record<TalentId, Talent>>): void {
	Object.assign(talents, replacements);
	for (const listener of listeners) listener();
}

export function getTalentIdsAll(): TalentId[] {
	return Object.keys(talents) as TalentId[];
}

export function getTalentIdsEnabled(): TalentId[] {
	return getTalentIdsAll().filter((id) => !getTalentById(id).isDisabled);
}
