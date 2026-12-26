import {afterEach, describe, expect, it} from "vitest";
import * as talent from "../src/lib/talent.ts";

afterEach(() => {
	talent.getTalentById("gura").enabled = true;
});

describe("isTalentId()", () => {
	it("accepts only the ids of talents", () => {
		expect(talent.isTalentId("gura")).toBe(true);
		for (const id of ["", " ", "Gura", "nobody", "toString"]) expect(talent.isTalentId(id)).toBe(false);
	});
});

describe("getTalentById()", () => {
	it("always returns the same object when called with the same id", () => {
		expect(talent.getTalentById("gura")).toBe(talent.getTalentById("gura"));
	});

	it("works with 'calli'", () => {
		const t = talent.getTalentById("calli");
		expect(t.name.last).toEqual("mori");
		expect(t.name.first).toEqual("calliope");
	});

	it("works with 'ina'", () => {
		const t = talent.getTalentById("ina");
		expect(t.name.last).toEqual("ninomae");
		expect(t.name.first).toEqual("ina'nis");
	});

	it("works with 'ame'", () => {
		const t = talent.getTalentById("ame");
		expect(t.name.last).toEqual("watson");
		expect(t.name.first).toEqual("amelia");
	});

	it("works with 'pekora'", () => {
		const t = talent.getTalentById("pekora");
		expect(t.name.last).toEqual("usada");
		expect(t.name.first).toEqual("pekora");
	});
});

describe("getTalentIdsEnabled()", () => {
	it("leaves out only disabled talents", () => {
		const idsBefore = talent.getTalentIdsEnabled();
		expect(idsBefore).toContain("gura");
		talent.getTalentById("gura").enabled = false;
		expect(talent.getTalentIdsEnabled()).toEqual(idsBefore.filter((id) => id !== "gura"));
	});
});

describe("getTalentCountEnabled()", () => {
	const amountOfEnabledTalents = talent.getTalentCountEnabled();
	const amountOfTalents = talent.getTalentIdsAll().length;

	it("should probably be greater than 0", () => {
		expect(amountOfEnabledTalents).toBeGreaterThan(0);
	});

	it("should be less than or equal to total amount of talents", () => {
		expect(amountOfEnabledTalents).toBeLessThanOrEqual(amountOfTalents);
	});

	it("doesn't count disabled talents", () => {
		talent.getTalentById("gura").enabled = false;
		expect(talent.getTalentCountEnabled()).toBe(amountOfEnabledTalents - 1);
	});
});

describe("calculateTalentVariationsEnabled()", () => {
	it("counts every pair of two different enabled talents, in both orders", () => {
		talent.getTalentById("gura").enabled = false;
		const ids = talent.getTalentIdsEnabled();
		const pairs = ids.flatMap((id1) => ids.filter((id2) => id2 !== id1).map((id2) => [id1, id2]));
		expect(talent.calculateTalentVariationsEnabled()).toBe(pairs.length);
	});
});

describe("getTalentImageUrl()", () => {
	it("points into the talent's own folder", () => {
		expect(talent.getTalentImageUrl("suisei", "eye-left")).toBe("images/talents/suisei/eye-left.webp");
	});
});
