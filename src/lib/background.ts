import backgroundImages from "virtual:background-images";
import {getRandomExcept, getRandomInt, mod} from "./util.ts";

// A background picked with prev/next is remembered across visits; a random one is not.
const storageKey = "backgroundIndex";

export function getBackgroundUrl(index: number): string {
	return `images/backgrounds/${backgroundImages[index]}`;
}

function deleteSavedBackgroundIndex(): void {
	localStorage.removeItem(storageKey);
}

function saveBackgroundIndex(index: number): void {
	localStorage.setItem(storageKey, String(index));
}

function loadSavedBackgroundIndex(): number | undefined {
	const index = localStorage.getItem(storageKey);
	if (typeof index === "string" && index.match(/^\d+/)) return parseInt(index);
}

function isBackgroundIndexValid(index: number | undefined): index is number {
	return typeof index === "number" && index >= 0 && index < backgroundImages.length;
}

/** The saved background if there is a valid one, otherwise a random one. */
export function decideBackgroundIndex(): number {
	const saved = loadSavedBackgroundIndex();
	if (isBackgroundIndexValid(saved)) return saved;
	deleteSavedBackgroundIndex();
	return getRandomInt(backgroundImages.length);
}

export function cycleBackground(index: number, step: 1 | -1): number {
	const newIndex = mod(index + step, backgroundImages.length);
	saveBackgroundIndex(newIndex);
	return newIndex;
}

/** A random background other than this one, or this one if there is no other. */
export function getRandomDifferentBackgroundIndex(index: number): number {
	deleteSavedBackgroundIndex();
	return getRandomExcept([...backgroundImages.keys()], [index]) ?? index;
}
