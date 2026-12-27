// The fusions as the app shows them: drawn when they are needed, and kept for a while.
import type {TalentId} from "../data/talents.ts";
import {createImage} from "./canvas.ts";
import {drawFused, drawOriginal} from "./draw.ts";
import {drawHappyFused, drawHappyOriginal} from "./drawHappy.ts";
import {getPlanUrls, planFusion} from "./fusionPlan.ts";
import {getTalentImageUrl} from "./images.ts";
import type {TalentPair} from "./selection.ts";

const maxKept = 4;
/**
 * Recent fusions by pair, oldest first. Size changes, swapping back and stepping back reuse them,
 * and a pair that is still being drawn is drawn only once.
 */
const kept = new Map<string, Promise<HTMLCanvasElement>>();

function getKept(key: string, draw: () => Promise<HTMLCanvasElement>): Promise<HTMLCanvasElement> {
	let fusion = kept.get(key);
	if (fusion) {
		kept.delete(key);
	} else {
		const drawing = draw();
		// Forget a failed draw, so the pair can be tried again.
		drawing.catch(() => {
			if (kept.get(key) === drawing) kept.delete(key);
		});
		fusion = drawing;
	}
	kept.set(key, fusion);
	if (kept.size > maxKept) kept.delete(kept.keys().next().value!);
	return fusion;
}

/** The fusion of id1's features onto id2's body, or the original portrait for the same talent twice. */
export function getFusion(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return getKept(`${id1} ${id2}`, () => (id1 === id2 ? drawOriginal(id1) : drawFused(id1, id2)));
}

/** Like `getFusion()`, with the eyes closed, for headpats. */
export function getHappyFusion(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return getKept(`${id1} ${id2} happy`, () => (id1 === id2 ? drawHappyOriginal(id1) : drawHappyFused(id1, id2)));
}

/** Drops the kept fusions with this talent, so they are drawn again with its current values. */
export function forgetFusions(id: TalentId): void {
	for (const key of [...kept.keys()]) {
		if (key.split(" ").includes(id)) kept.delete(key);
	}
}

const prefetchedUrls = new Set<string>();

/** Downloads the layers of fusions that are likely next, so they draw sooner. */
export function prefetchFusions(pairs: readonly TalentPair[]): void {
	for (const [id1, id2] of pairs) {
		const urls = id1 === id2 ? [getTalentImageUrl(id1, "original")] : getPlanUrls(planFusion(id1, id2));
		for (const url of urls) {
			if (prefetchedUrls.has(url)) continue;
			prefetchedUrls.add(url);
			createImage(url).fetchPriority = "low";
		}
	}
}
