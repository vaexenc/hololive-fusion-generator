// Compares face values with the range of the 14 approved talents. Needs Node 24 or later.
//   node scripts/face-proportions.ts            values outside the range, of all other talents
//   node scripts/face-proportions.ts niko ...   all values of these talents
// A value outside the range is a reason to look at the faces again, not proof of a mistake.
import type {TalentId} from "../src/data/talents.ts";
import {getTalentById, getTalentIdsAll, isTalentId} from "../src/lib/talent.ts";
import {approvedIds} from "./approved-talents.ts";

function getMedian(values: number[]): number {
	const sorted = values.toSorted((a, b) => a - b);
	const middle = (sorted.length - 1) / 2;
	// An even number of values has two in the middle.
	return (sorted[Math.floor(middle)] + sorted[Math.ceil(middle)]) / 2;
}

/** The height from the eyes to the chin. Most values are measured in multiples of it. */
function getFaceHeight(id: TalentId): number {
	const {chinY, eyes} = getTalentById(id).second;
	return chinY - eyes.y;
}

function getMouthSpace(id: TalentId): number {
	return getTalentById(id).second.mouth.width / getFaceHeight(id);
}

const medianMouthSpace = getMedian(approvedIds.map(getMouthSpace));

const checks: {name: string; hint: string; measure: (id: TalentId) => number}[] = [
	{
		name: "face height, from the eyes to the chin, as a share of the picture",
		hint: "how large the face is in the portrait",
		measure: getFaceHeight,
	},
	{
		name: "second.eyes.width / face height",
		hint: "too high: others' eyes are too big on this face; too low: too small",
		measure: (id) => getTalentById(id).second.eyes.width / getFaceHeight(id),
	},
	{
		name: "second.eyes.faceCenterXToEyeDistance / face height",
		hint: "too high: others' eyes are too far apart on this face",
		measure: (id) => getTalentById(id).second.eyes.faceCenterXToEyeDistance / getFaceHeight(id),
	},
	{
		name: "second.mouth.width / face height",
		hint: "too low: others' mouths and noses are too small on this face",
		measure: getMouthSpace,
	},
	{
		name: "second.mouth.y, from the eyes (0) to the chin (1)",
		hint: "too low: others' mouths sit too high on this face",
		measure: (id) => (getTalentById(id).second.mouth.y - getTalentById(id).second.eyes.y) / getFaceHeight(id),
	},
	{
		name: "second.nose.y, from the eyes (0) to the chin (1)",
		hint: "too low: others' noses sit too high on this face",
		measure: (id) => (getTalentById(id).second.nose.y - getTalentById(id).second.eyes.y) / getFaceHeight(id),
	},
	{
		name: "first.eyes.xRight - first.eyes.xLeft",
		hint: "too high: this talent's eyes are too small on others",
		measure: (id) => getTalentById(id).first.eyes.xRight - getTalentById(id).first.eyes.xLeft,
	},
	{
		name: "mouth size on others, compared with the own face",
		hint: "below about 0.8: this talent's mouth looks too small on others; above about 1.5: too large",
		measure: (id) => medianMouthSpace / getMouthSpace(id) / getTalentById(id).first.mouth.width,
	},
];

const selected = process.argv.slice(2);
if (!selected.every(isTalentId)) {
	console.error(`Unknown talent: ${selected.find((id) => !isTalentId(id))}`);
	process.exit(1);
}
const ids = selected.length ? selected : getTalentIdsAll().filter((id) => !approvedIds.includes(id));

for (const {name, hint, measure} of checks) {
	const approved = approvedIds.map(measure);
	const min = Math.min(...approved);
	const max = Math.max(...approved);
	const median = getMedian(approved);
	console.log(`${name}\n  approved: ${min.toFixed(3)} to ${max.toFixed(3)}, median ${median.toFixed(3)} (${hint})`);
	for (const id of ids) {
		const value = measure(id);
		const verdict = value < min ? "  below" : value > max ? "  above" : "";
		if (verdict || selected.length) console.log(`  ${id.padEnd(10)}${value.toFixed(3)}${verdict}`);
	}
}
