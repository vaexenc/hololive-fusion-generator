import {afterEach, describe, expect, it} from "vitest";
import {talents} from "../src/data/talents.ts";
import {
	applyEdits,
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
	applyEdits();
});

describe("talent edits", () => {
	it("list the change", () => {
		const saved = talents.gura.second.mouth.y;
		setValue("gura", getField("second.mouth.y"), 0.7);
		expect(formatChanges(getEdits())).toContain(`\ngura.second.mouth.y: ${saved} -> 0.7\n`);
	});

	it("list a left-out field with its default", () => {
		setValue("gura", getField("second.rotation"), 7);
		expect(formatChanges(getEdits())).toContain("gura.second.rotation: unset (default 0) -> 7");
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

describe("applyEdits", () => {
	it("replaces a talent with an edited copy, and brings the saved one back on reset", () => {
		const saved = getTalentById("gura");
		const {y} = saved.second.mouth;
		setValue("gura", getField("second.mouth.y"), 0.7);
		setValue("gura", getField("second.rotation"), 7);
		expect(getTalentById("gura")).toBe(saved);

		expect(applyEdits()).toBe(true);
		expect(getTalentById("gura")).toEqual({
			...saved,
			second: {...saved.second, rotation: 7, mouth: {...saved.second.mouth, y: 0.7}},
		});
		expect(saved.second.mouth.y).toBe(y);
		expect(saved.second).not.toHaveProperty("rotation");

		resetEdits();
		expect(applyEdits()).toBe(true);
		expect(getTalentById("gura")).toBe(saved);
	});

	it("only replaces talents whose edits have changed", () => {
		setValue("gura", getField("second.nose.y"), 0.5);
		applyEdits();
		const gura = getTalentById("gura");
		expect(applyEdits()).toBe(false);
		setValue("ame", getField("second.nose.y"), 0.5);
		expect(applyEdits()).toBe(true);
		expect(getTalentById("gura")).toBe(gura);
	});
});

describe("roundToStep", () => {
	it("rounds to the step's decimals", () => {
		expect(roundToStep(0.1 + 0.2, 0.001)).toBe(0.3);
		expect(roundToStep(6.04, 0.1)).toBe(6);
		expect(roundToStep(-10.714, 0.01)).toBe(-10.71);
	});
});
