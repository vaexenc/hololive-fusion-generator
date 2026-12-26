import {afterEach, describe, expect, it} from "vitest";
import {talents} from "../src/data/talents.ts";
import {
	firstFields,
	formatChanges,
	getEdits,
	resetEdits,
	roundToStep,
	secondFields,
	setValue,
	type Field,
} from "../src/dev/talentEdits.ts";
import {getTalentById} from "../src/lib/talent.ts";

function getField(path: string): Field {
	return [...firstFields, ...secondFields].find((field) => field.path === path)!;
}

afterEach(() => {
	resetEdits();
});

describe("talent edits", () => {
	it("change the live talent and list the change", () => {
		const saved = talents.gura.second.mouth.y;
		setValue("gura", getField("second.mouth.y"), 0.7);
		expect(talents.gura.second.mouth.y).toBe(0.7);
		expect(formatChanges(getEdits())).toContain(`\ngura.second.mouth.y: ${saved} -> 0.7\n`);
	});

	it("add a left-out field and remove it again on reset", () => {
		expect(talents.gura.second).not.toHaveProperty("rotation");
		setValue("gura", getField("second.rotation"), 7);
		expect(getTalentById("gura").second.rotation).toBe(7);
		expect(formatChanges(getEdits())).toContain("gura.second.rotation: unset (default 0) -> 7");
		expect(resetEdits()).toEqual(["gura"]);
		expect(talents.gura.second).not.toHaveProperty("rotation");
	});

	it("drop a change that is set back to the saved value", () => {
		const field = getField("first.eyes.y");
		const saved = talents.kiara.first.eyes.y;
		setValue("kiara", field, saved + 0.01);
		setValue("kiara", field, saved);
		expect(getEdits()).toEqual({});
		expect(formatChanges(getEdits())).toBe("");
	});

	it("list changes in talents.ts order", () => {
		setValue("gura", getField("second.nose.y"), 0.5);
		setValue("sora", getField("first.mouth.x"), 0.5);
		const lines = formatChanges(getEdits()).trim().split("\n");
		expect(lines.slice(1).map((line) => line.split(":")[0])).toEqual(["sora.first.mouth.x", "gura.second.nose.y"]);
	});
});

describe("roundToStep", () => {
	it("rounds to the step's decimals", () => {
		expect(roundToStep(0.1 + 0.2, 0.001)).toBe(0.3);
		expect(roundToStep(6.04, 0.1)).toBe(6);
		expect(roundToStep(-10.714, 0.01)).toBe(-10.71);
	});
});
