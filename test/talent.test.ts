import {describe, expect, it, vi} from "vitest";
import * as talent from "../src/lib/talent.ts";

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

describe("replaceTalents()", () => {
	it("replaces the data and tells subscribers", () => {
		const saved = talent.getTalentById("gura");
		const replacement = {...saved};
		const listener = vi.fn();
		const unsubscribe = talent.subscribeToTalents(listener);
		talent.replaceTalents({gura: replacement});
		expect(talent.getTalentById("gura")).toBe(replacement);
		expect(listener).toHaveBeenCalledTimes(1);
		unsubscribe();
		talent.replaceTalents({gura: saved});
		expect(talent.getTalentById("gura")).toBe(saved);
		expect(listener).toHaveBeenCalledTimes(1);
	});
});

describe("getTalentIdsEnabled()", () => {
	it("leaves out only disabled talents", () => {
		const idsBefore = talent.getTalentIdsEnabled();
		expect(idsBefore).toContain("gura");
		const saved = talent.getTalentById("gura");
		talent.replaceTalents({gura: {...saved, isDisabled: true}});
		expect(talent.getTalentIdsEnabled()).toEqual(idsBefore.filter((id) => id !== "gura"));
		talent.replaceTalents({gura: saved});
	});
});
