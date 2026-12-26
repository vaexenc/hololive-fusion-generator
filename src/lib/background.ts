import {backgroundImages} from "./backgroundImages.ts";
import {loadItem, removeItem, saveItem} from "./storage.ts";
import {getRandomExcept, getRandomInt, mod} from "./util.ts";

// A background picked with prev/next is remembered across visits; a random one is not.
const storageKey = "backgroundIndex";

export function getBackgroundUrl(index: number): string {
	return `images/backgrounds/${backgroundImages[index]}`;
}

/** The saved background if there is a valid one, otherwise a random one. */
export function decideBackgroundIndex(): number {
	const saved = parseInt(loadItem(storageKey) ?? "");
	if (saved >= 0 && saved < backgroundImages.length) return saved;
	removeItem(storageKey);
	return getRandomInt(backgroundImages.length);
}

export function cycleBackground(index: number, step: 1 | -1): number {
	const newIndex = mod(index + step, backgroundImages.length);
	saveItem(storageKey, String(newIndex));
	return newIndex;
}

/** A random background other than this one, or this one if there is no other. */
export function getRandomDifferentBackgroundIndex(index: number): number {
	removeItem(storageKey);
	return getRandomExcept([...backgroundImages.keys()], [index]) ?? index;
}
