import customNamesJson from "../data/customNames.json" with {type: "json"};
import {getTalentById, type Talent} from "./talent.ts";

interface FullName {
	last: string;
	first: string;
}

type NamePart = keyof FullName;

/** Overrides for specific pairs, keyed `"<idA> <idB>"`. */
const customNames: Record<string, FullName> = customNamesJson;

function capitalize(text: string): string {
	return text[0].toUpperCase() + text.slice(1);
}

/** Joins two pieces, dropping a doubled letter at the seam: "ina" + "ara" = "inara". */
function join(before: string, after: string): string {
	const shared = before.slice(-1).toLowerCase() === after[0].toLowerCase();
	return (shared ? before.slice(0, -1) : before) + after;
}

/** Fuses one part of A's and B's names. docs/adding-a-talent.md#names explains the rules. */
function fusePart(talent1: Talent, talent2: Talent, part: NamePart): string {
	const name1 = talent1.name[part];
	const name2 = talent2.name[part];
	if (!name1 || !name2) return name1 || name2;
	const before = talent1.name[`${part}Before`];
	const fusion = join(before, talent2.name[`${part}After`]);
	// A fusion that recreates either name takes B's whole name instead.
	return fusion === name1 || fusion === name2 ? join(before, name2) : fusion;
}

function fuseNames(id1: string, id2: string): FullName {
	const talent1 = getTalentById(id1);
	const talent2 = getTalentById(id2);
	if (id1 === id2) return talent1.name;
	const customName = customNames[id1 + " " + id2];
	if (customName) return customName;
	return {last: fusePart(talent1, talent2, "last"), first: fusePart(talent1, talent2, "first")};
}

function formatName({last, first}: FullName): string {
	return [last, first].filter(Boolean).map(capitalize).join(" ");
}

export function getFullNameStringById(id: string): string {
	return formatName(getTalentById(id).name);
}

export function getFusionStringByIds(id1: string, id2: string): string {
	return formatName(fuseNames(id1, id2));
}
