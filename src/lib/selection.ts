import type {TalentId} from "../data/talents.ts";
import {getTalentIdsEnabled} from "./talent.ts";
import {getRandomInt, mod} from "./util.ts";

/** Enabled talents in dropdown order. */
export const talentIds = getTalentIdsEnabled();

/** The picked talents: the first lends the face, the second the body. */
export type TalentPair = readonly [TalentId, TalentId];
export type Side = 0 | 1;

/** The talent `step` places away from `id` in `ids` (by default the dropdown order), wrapping around. */
export function stepTalent(id: TalentId, step: number, ids: readonly TalentId[] = talentIds): TalentId {
	return ids[mod(ids.indexOf(id) + step, ids.length)];
}

/** Like `stepTalent()`, but stops at the first and last of `ids`. */
export function jumpTalent(id: TalentId, step: number, ids: readonly TalentId[] = talentIds): TalentId {
	return ids[Math.min(Math.max(ids.indexOf(id) + step, 0), ids.length - 1)];
}

/** The pairs one arrow press away, on either side. */
export function getNeighborPairs([id1, id2]: TalentPair): TalentPair[] {
	return [
		[stepTalent(id1, -1), id2],
		[stepTalent(id1, 1), id2],
		[id1, stepTalent(id2, -1)],
		[id1, stepTalent(id2, 1)],
	];
}

/** A random talent that is none of `excluded`. Callers make sure one is left. */
function getRandomTalentExcept(excluded: readonly TalentId[]): TalentId {
	const candidates = talentIds.filter((id) => !excluded.includes(id));
	return candidates[getRandomInt(candidates.length)];
}

/** A new random talent for one side, different from both current ones. */
export function randomizeOne(pair: TalentPair, side: Side): TalentPair {
	if (talentIds.length <= 1) return pair;
	const newId = talentIds.length === 2 ? stepTalent(pair[side], 1) : getRandomTalentExcept(pair);
	return side === 0 ? [newId, pair[1]] : [pair[0], newId];
}

/** New random talents for both sides, each different from what it was and from each other. */
export function randomizeBoth([oldId1, oldId2]: TalentPair): TalentPair {
	if (talentIds.length <= 1) return [oldId1, oldId2];
	const newId1 = getRandomTalentExcept([oldId1]);
	const newId2 = talentIds.length === 2 ? stepTalent(newId1, 1) : getRandomTalentExcept([oldId2, newId1]);
	return [newId1, newId2];
}

function getTalentParam(params: URLSearchParams, name: string): TalentId | undefined {
	const param = params.get(name);
	return talentIds.find((id) => id === param);
}

/** A random pair, overridden by the `f` (first) and `s` (second) URL parameters. */
export function getInitialPair(search: string): TalentPair {
	const start = talentIds[getRandomInt(talentIds.length)];
	const [random1, random2] = randomizeBoth([start, start]);
	const params = new URLSearchParams(search);
	return [getTalentParam(params, "f") ?? random1, getTalentParam(params, "s") ?? random2];
}

/** `search` with `f` and `s` set to the picked talents, or unchanged if it has neither parameter. */
export function updatePairParams(search: string, [first, second]: TalentPair): string {
	const params = new URLSearchParams(search);
	if (!params.has("f") && !params.has("s")) return search;
	params.set("f", first);
	params.set("s", second);
	return `?${params}`;
}
