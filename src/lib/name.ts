import {customNames} from "../data/customNames.ts";
import type {TalentId} from "../data/talents.ts";
import {getPairKey} from "./selection.ts";
import {getTalentById, type Talent} from "./talent.ts";

export interface FullName {
	last: string;
	first: string;
	/** Shows both parts as written instead of capitalizing them. */
	keepCase?: boolean;
}

type NamePart = "last" | "first";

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

function fuseNames(id1: TalentId, id2: TalentId): FullName {
	const talent1 = getTalentById(id1);
	const talent2 = getTalentById(id2);
	if (id1 === id2) return talent1.name;
	const customName = customNames[getPairKey(id1, id2)];
	if (customName) return customName;
	// A single-name talent in second place makes the fusion a single name too: Gura + IRyS = "GuRyS".
	const last = talent2.name.last ? fusePart(talent1, talent2, "last") : "";
	return {last, first: fusePart(talent1, talent2, "first")};
}

/** Joins the parts of a name made from these talents, last name first unless one of them is written the other way. */
function formatName({last, first, keepCase}: FullName, ids: TalentId[]): string {
	const isFirstNameFirst = ids.some((id) => getTalentById(id).name.isFirstNameFirst);
	const parts = (isFirstNameFirst ? [first, last] : [last, first]).filter(Boolean);
	return (keepCase ? parts : parts.map(capitalize)).join(" ");
}

export function getFullNameStringById(id: TalentId): string {
	return formatName(getTalentById(id).name, [id]);
}

export function getFusionStringByIds(id1: TalentId, id2: TalentId): string {
	return formatName(fuseNames(id1, id2), [id1, id2]);
}
