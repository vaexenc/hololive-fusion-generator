import {getTalentIdsEnabled} from "./talent.ts";
import {getRandomInt, getRandomIntUnique, mod} from "./util.ts";

/** Enabled talents in dropdown order. The pickers store indices into this list. */
export const talentIds = getTalentIdsEnabled();

export type TalentIndices = readonly [number, number];
export type Side = 0 | 1;

export function stepTalentIndex(talentIndex: number, step: number): number {
	return mod(talentIndex + step, talentIds.length);
}

/** A new random talent for one side, different from both current ones. */
export function randomizeOne(indices: TalentIndices, side: Side): TalentIndices {
	if (talentIds.length <= 1) return indices;
	const talentIndex = indices[side];
	const newTalentIndex =
		talentIds.length === 2
			? stepTalentIndex(talentIndex, 1)
			: getRandomIntUnique(talentIds.length, [talentIndex, indices[side === 0 ? 1 : 0]]);
	return side === 0 ? [newTalentIndex, indices[1]] : [indices[0], newTalentIndex];
}

/** New random talents for both sides, each different from what it was and from each other. */
export function randomizeBoth([oldTalentIndex1, oldTalentIndex2]: TalentIndices): TalentIndices {
	if (talentIds.length <= 1) return [oldTalentIndex1, oldTalentIndex2];
	const newTalentIndex1 = getRandomIntUnique(talentIds.length, oldTalentIndex1);
	const newTalentIndex2 =
		talentIds.length === 2
			? stepTalentIndex(newTalentIndex1, 1)
			: getRandomIntUnique(talentIds.length, [oldTalentIndex2, newTalentIndex1]);
	return [newTalentIndex1, newTalentIndex2];
}

/** A random pair, overridden by the `f` (first) and `s` (second) URL parameters. */
export function getInitialTalentIndices(search: string): TalentIndices {
	const start = getRandomInt(talentIds.length);
	const [random1, random2] = randomizeBoth([start, start]);
	const urlParams = new URLSearchParams(search);
	const first = talentIds.indexOf(urlParams.get("f") ?? "");
	const second = talentIds.indexOf(urlParams.get("s") ?? "");
	return [first >= 0 ? first : random1, second >= 0 ? second : random2];
}
