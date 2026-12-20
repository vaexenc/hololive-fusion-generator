import customNamesJson from "../data/customNames.json" with {type: "json"};
import {getTalentById, getTalentIdsAll, type Talent, type TalentName} from "./talent.ts";

export interface FullName {
	last: string;
	first: string;
}

type NameType = keyof FullName;

const customNames: Record<string, FullName> = customNamesJson;

function changeFirstCharToUppercase(string: string): string {
	return string[0].toUpperCase() + string.slice(1);
}

function isLastCharOfStr1SameAsFirstCharOfStr2(string1: string, string2: string): boolean {
	return string1.slice(-1).toLowerCase() === string2[0].toLowerCase();
}

function removeLastCharOfString(string: string): string {
	return string.slice(0, -1);
}

function concatStringWithoutSameCharInMiddle(string1: string, string2: string): string {
	if (isLastCharOfStr1SameAsFirstCharOfStr2(string1, string2))
		return removeLastCharOfString(string1) + string2;
	return string1 + string2;
}

function getCustomNameTupleString(talent1: Talent, talent2: Talent): string {
	return talent1.id + " " + talent2.id;
}

function returnUndefinedStringOrArgument(string: string | undefined): string {
	return string || "undefined";
}

function getTalentFullName(talent: Talent): FullName {
	return {
		last: changeFirstCharToUppercase(talent.name.last),
		first: changeFirstCharToUppercase(talent.name.first)
	};
}

function getCustomName(talent1: Talent, talent2: Talent): FullName | undefined {
	const nameTupleString = getCustomNameTupleString(talent1, talent2);
	if (nameTupleString in customNames) return customNames[nameTupleString];
}

function fuseTalentNameChunks(
	chunkBefore: string,
	chunkAfter: string,
	talent1Name: string,
	talent2Name: string
): string {
	const fusion = concatStringWithoutSameCharInMiddle(chunkBefore, chunkAfter);
	if (fusion === talent1Name || fusion === talent2Name) {
		return concatStringWithoutSameCharInMiddle(chunkBefore, talent2Name);
	}
	return fusion;
}

function fuseTalentNamesOfSameType(talent1: Talent, talent2: Talent, nameType: NameType): string {
	return fuseTalentNameChunks(
		talent1.name[`${nameType}Before`],
		talent2.name[`${nameType}After`],
		talent1.name[nameType],
		talent2.name[nameType]
	);
}

function fuseTalentNamesOfSameTypeEvenIfMissing(
	talent1: Talent,
	talent2: Talent,
	nameType: NameType
): string {
	if (talent1.name[nameType] && talent2.name[nameType])
		return fuseTalentNamesOfSameType(talent1, talent2, nameType);
	return talent1.name[nameType] || talent2.name[nameType];
}

function fuseTalentFullNames(talent1: Talent, talent2: Talent): FullName {
	if (talent1 === talent2) return getTalentFullName(talent1);
	const customName = getCustomName(talent1, talent2);
	if (customName) return customName;
	return {
		last: fuseTalentNamesOfSameTypeEvenIfMissing(talent1, talent2, "last"),
		first: fuseTalentNamesOfSameTypeEvenIfMissing(talent1, talent2, "first")
	};
}

function fuseTalentFullNamesById(id1: string, id2: string): FullName {
	return fuseTalentFullNames(getTalentById(id1), getTalentById(id2));
}

function getFullNameString(nameObj: FullName | TalentName): string {
	const fullName = [];
	for (const nameType of ["last", "first"] as const) {
		if (nameObj[nameType]) fullName.push(changeFirstCharToUppercase(nameObj[nameType]));
	}
	return fullName.join(" ");
}

export function getFullNameStringById(id: string): string {
	return getFullNameString(getTalentById(id).name);
}

export function getFusionStringByIds(id1: string, id2: string): string {
	return getFullNameString(fuseTalentFullNamesById(id1, id2));
}

function getFullNameStringDebug(fullName: FullName | TalentName): string {
	return (
		changeFirstCharToUppercase(returnUndefinedStringOrArgument(fullName.last)) +
		" " +
		changeFirstCharToUppercase(returnUndefinedStringOrArgument(fullName.first))
	);
}

interface NameVariation {
	talent1: Talent;
	talent2: Talent;
	fusion: FullName;
}

function getVariationsTwoTalents(talent1: Talent, talent2: Talent): NameVariation[] {
	return [
		{talent1, talent2, fusion: fuseTalentFullNames(talent1, talent2)},
		{talent1: talent2, talent2: talent1, fusion: fuseTalentFullNames(talent2, talent1)}
	];
}

function getAllNameVariations(): NameVariation[] {
	const nameVariations = [];
	const talentIds = getTalentIdsAll();
	for (let i = 0; i < talentIds.length; i++) {
		for (let j = i + 1; j < talentIds.length; j++) {
			const talent1 = getTalentById(talentIds[i]);
			const talent2 = getTalentById(talentIds[j]);
			nameVariations.push(...getVariationsTwoTalents(talent1, talent2));
		}
	}
	return nameVariations;
}

function getAllNameVariationsForTalent(talentId: string): NameVariation[] {
	const nameVariations = [];
	for (const currentId of getTalentIdsAll()) {
		if (talentId === currentId) continue;
		const talent1 = getTalentById(talentId);
		const talent2 = getTalentById(currentId);
		nameVariations.push(...getVariationsTwoTalents(talent1, talent2));
	}
	return nameVariations;
}

function printNameFusionFormatted({talent1, talent2, fusion}: NameVariation): void {
	const talent1FullName = getFullNameStringDebug(talent1.name);
	const talent2FullName = getFullNameStringDebug(talent2.name);
	const fusionFullName = getFullNameStringDebug(fusion);
	console.log(talent1FullName + " + " + talent2FullName + " = " + fusionFullName);
}

export function printAllNameVariations(): void {
	for (const variation of getAllNameVariations()) printNameFusionFormatted(variation);
}

export function printAllNameVariationsForTalent(talentId: string): void {
	for (const variation of getAllNameVariationsForTalent(talentId)) {
		printNameFusionFormatted(variation);
	}
}
