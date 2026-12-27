// The fusions as the app shows them: drawn when they are needed, and kept for a while.
import type {TalentId} from "../data/talents.ts";
import {drawFused, drawOriginal} from "./draw.ts";
import {drawHappyFused, drawHappyOriginal} from "./drawHappy.ts";
import {getPlanUrls, planFusion} from "./fusionPlan.ts";
import {createImage} from "./loadImages.ts";
import {getPairKey, type PairKey, type TalentPair} from "./selection.ts";
import {getTalentById, type Talent} from "./talent.ts";
import {getTalentImageUrl} from "./talentImages.ts";

/** How the app shows a pair: as a fusion, or as the original portrait if it is the same talent twice. */
interface Drawing {
	normal: () => Promise<HTMLCanvasElement>;
	happy: () => Promise<HTMLCanvasElement>;
	/** The images that `normal` draws. */
	getUrls: () => string[];
}

function getDrawing([id1, id2]: TalentPair): Drawing {
	if (id1 === id2) {
		return {
			normal: () => drawOriginal(id1),
			happy: () => drawHappyOriginal(id1),
			getUrls: () => [getTalentImageUrl(id1, "original")],
		};
	}
	return {
		normal: () => drawFused(id1, id2),
		happy: () => drawHappyFused(id1, id2),
		getUrls: () => getPlanUrls(planFusion(id1, id2)),
	};
}

/** A pair's portraits, each from when it is first needed. */
interface KeptFusion {
	/** The data they are drawn from. */
	first: Talent;
	second: Talent;
	normal?: Promise<HTMLCanvasElement>;
	happy?: Promise<HTMLCanvasElement>;
}

const maxKept = 4;
/**
 * Recent fusions by pair, oldest first. Size changes, swapping back and stepping back reuse them,
 * and a pair that is still being drawn is drawn only once.
 */
const kept = new Map<PairKey, KeptFusion>();

/** The pair's kept portrait of this kind, or a new one if there is none for the talents' current data. */
function getKept(kind: "normal" | "happy", pair: TalentPair): Promise<HTMLCanvasElement> {
	const [id1, id2] = pair;
	const key = getPairKey(id1, id2);
	const first = getTalentById(id1);
	const second = getTalentById(id2);
	const last = kept.get(key);
	const fusion: KeptFusion = last?.first === first && last.second === second ? last : {first, second};
	// Moves it to the end, as the newest.
	kept.delete(key);
	kept.set(key, fusion);
	if (kept.size > maxKept) kept.delete(kept.keys().next().value!);

	const drawn = fusion[kind];
	if (drawn) return drawn;
	const canvas = getDrawing(pair)[kind]();
	fusion[kind] = canvas;
	// Forget a failed draw, so it can be tried again.
	canvas.catch(() => delete fusion[kind]);
	return canvas;
}

/** The fusion of id1's features onto id2's body, or the original portrait for the same talent twice. */
export function getFusion(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return getKept("normal", [id1, id2]);
}

/** Like `getFusion()`, with the eyes closed, for headpats. */
export function getHappyFusion(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return getKept("happy", [id1, id2]);
}

const prefetchedUrls = new Set<string>();

/** Downloads the layers of fusions that are likely next, so they draw sooner. */
export function prefetchFusions(pairs: readonly TalentPair[]): void {
	for (const pair of pairs) {
		for (const url of getDrawing(pair).getUrls()) {
			if (prefetchedUrls.has(url)) continue;
			prefetchedUrls.add(url);
			createImage(url).fetchPriority = "low";
		}
	}
}
