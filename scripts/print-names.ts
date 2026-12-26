// Prints fused names for review, both orders of each pair. Needs Node 24 or later.
//   node scripts/print-names.ts            every pair
//   node scripts/print-names.ts gura ...   only pairs that include these talents
import type {TalentId} from "../src/data/talents.ts";
import {getFullNameStringById, getFusionStringByIds} from "../src/lib/name.ts";
import {getTalentIdsAll, isTalentId} from "../src/lib/talent.ts";

const ids = getTalentIdsAll();
const selected = process.argv.slice(2);

if (!selected.every(isTalentId)) {
	console.error(`Unknown talent: ${selected.find((id) => !isTalentId(id))}`);
	process.exit(1);
}

function printFusion(id1: TalentId, id2: TalentId): void {
	const names = `${getFullNameStringById(id1)} + ${getFullNameStringById(id2)}`;
	console.log(`${names} = ${getFusionStringByIds(id1, id2)}`);
}

for (const [i, id1] of ids.entries()) {
	for (const id2 of ids.slice(i + 1)) {
		if (selected.length && !selected.includes(id1) && !selected.includes(id2)) continue;
		// A selected talent comes first in its pairs.
		const [a, b] = selected.length && !selected.includes(id1) ? [id2, id1] : [id1, id2];
		printFusion(a, b);
		printFusion(b, a);
	}
}
