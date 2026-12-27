import {backgroundImages} from "./backgroundImages.ts";
import {loadItem, removeItem, saveItem} from "./storage.ts";
import {getRandomExcept, getRandomInt, mod} from "./util.ts";

const storageKey = "backgroundIndex";

export function getBackgroundUrl(index: number): string {
	return `/images/backgrounds/${backgroundImages[index]}`;
}

/** The saved background if there is a valid one, otherwise a random one. */
export function decideBackgroundIndex(): number {
	const saved = parseInt(loadItem(storageKey) ?? "");
	if (saved >= 0 && saved < backgroundImages.length) return saved;
	forgetBackgroundIndex();
	return getRandomInt(backgroundImages.length);
}

/** Has the next visit start with this background. */
export function saveBackgroundIndex(index: number): void {
	saveItem(storageKey, String(index));
}

/** Has the next visit start with a random background. */
export function forgetBackgroundIndex(): void {
	removeItem(storageKey);
}

/** The background `step` places away from this one, wrapping around. */
export function stepBackgroundIndex(index: number, step: 1 | -1): number {
	return mod(index + step, backgroundImages.length);
}

/** A random background other than this one, or this one if there is no other. */
export function getRandomDifferentBackgroundIndex(index: number): number {
	return getRandomExcept([...backgroundImages.keys()], [index]) ?? index;
}
