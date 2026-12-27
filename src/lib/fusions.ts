// The fusions as the app shows them: drawn when they are needed, and kept for a while.
import type {TalentId} from "../data/talents.ts";
import {drawFused, drawOriginal} from "./draw.ts";
import {drawHappyFused, drawHappyOriginal} from "./drawHappy.ts";
import {getPlanUrls, planFusion} from "./fusionPlan.ts";
import {createImage} from "./loadImages.ts";
import {getPairKey, type TalentPair} from "./selection.ts";
import {getTalentById, type Talent} from "./talent.ts";
import {getTalentImageUrl} from "./talentImages.ts";

interface KeptFusion {
	/** The data it is drawn from. */
	first: Talent;
	second: Talent;
	canvas: Promise<HTMLCanvasElement>;
}

const maxKept = 4;
/**
 * Recent fusions by pair, oldest first. Size changes, swapping back and stepping back reuse them,
 * and a pair that is still being drawn is drawn only once.
 */
const kept = new Map<string, KeptFusion>();

/** The kept fusion of this kind for the pair, or a new one from `draw` if there is none for the talents' current data. */
function getKept(
	kind: "normal" | "happy",
	[id1, id2]: TalentPair,
	draw: () => Promise<HTMLCanvasElement>,
): Promise<HTMLCanvasElement> {
	const key = `${getPairKey(id1, id2)} ${kind}`;
	const first = getTalentById(id1);
	const second = getTalentById(id2);
	let fusion = kept.get(key);
	if (fusion?.first !== first || fusion.second !== second) {
		const canvas = draw();
		// Forget a failed draw, so the pair can be tried again.
		canvas.catch(() => {
			if (kept.get(key)?.canvas === canvas) kept.delete(key);
		});
		fusion = {first, second, canvas};
	}
	// Moves it to the end, as the newest.
	kept.delete(key);
	kept.set(key, fusion);
	if (kept.size > maxKept) kept.delete(kept.keys().next().value!);
	return fusion.canvas;
}

/** The fusion of id1's features onto id2's body, or the original portrait for the same talent twice. */
export function getFusion(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return getKept("normal", [id1, id2], () => (id1 === id2 ? drawOriginal(id1) : drawFused(id1, id2)));
}

/** Like `getFusion()`, with the eyes closed, for headpats. */
export function getHappyFusion(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return getKept("happy", [id1, id2], () => (id1 === id2 ? drawHappyOriginal(id1) : drawHappyFused(id1, id2)));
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
