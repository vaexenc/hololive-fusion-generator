// Prints what the Python scripts need to know about each talent, as JSON. talents.py runs this. Needs Node 24 or later.
import type {TalentId} from "../src/data/talents.ts";
import {getTalentById, getTalentIdsAll} from "../src/lib/talent.ts";
import {getBodyImages, getFeatureImages, getImageNames} from "../src/lib/talentImages.ts";

/** Null for a talent whose entry is too incomplete to tell which images it needs. */
function describe(id: TalentId) {
	try {
		return {
			images: getImageNames(id),
			masks: getBodyImages(id).masks.map(({name}) => name),
			eyeImages: getFeatureImages(id).eyes,
			eyes: getTalentById(id).first.eyes,
		};
	} catch {
		return null;
	}
}

process.stdout.write(JSON.stringify(Object.fromEntries(getTalentIdsAll().map((id) => [id, describe(id)]))));
