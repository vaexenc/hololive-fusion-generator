import {describe, expect, it} from "vitest";
import * as selection from "../src/lib/selection.ts";

const {talentIds} = selection;

describe("stepTalent()", () => {
	it("moves through the dropdown order and wraps around", () => {
		expect(selection.stepTalent(talentIds[0], 1)).toBe(talentIds[1]);
		expect(selection.stepTalent(talentIds[1], -1)).toBe(talentIds[0]);
		expect(selection.stepTalent(talentIds[0], -1)).toBe(talentIds.at(-1));
		expect(selection.stepTalent(talentIds.at(-1)!, 1)).toBe(talentIds[0]);
	});
});

describe("jumpTalent()", () => {
	it("moves several places through the dropdown order", () => {
		expect(selection.jumpTalent(talentIds[2], 5)).toBe(talentIds[7]);
		expect(selection.jumpTalent(talentIds[7], -5)).toBe(talentIds[2]);
	});

	it("stops at both ends", () => {
		expect(selection.jumpTalent(talentIds[2], -5)).toBe(talentIds[0]);
		expect(selection.jumpTalent(talentIds.at(-3)!, 5)).toBe(talentIds.at(-1));
	});
});

describe("getNeighborPairs()", () => {
	it("steps each side once in both directions", () => {
		const [id1, id2] = [talentIds[1], talentIds[5]];
		expect(selection.getNeighborPairs([id1, id2])).toEqual([
			[talentIds[0], id2],
			[talentIds[2], id2],
			[id1, talentIds[4]],
			[id1, talentIds[6]],
		]);
	});
});

describe("randomizeOne()", () => {
	it("changes only its side, to a talent different from both", () => {
		for (let i = 0; i < 100; i++) {
			const [first, second] = selection.randomizeOne(["gura", "kiara"], 1);
			expect(first).toBe("gura");
			expect(talentIds).toContain(second);
			expect(["gura", "kiara"]).not.toContain(second);
		}
	});
});

describe("randomizeBoth()", () => {
	it("picks two different talents, each different from before", () => {
		for (let i = 0; i < 100; i++) {
			const [first, second] = selection.randomizeBoth(["gura", "kiara"]);
			expect(first).not.toBe("gura");
			expect(second).not.toBe("kiara");
			expect(first).not.toBe(second);
		}
	});
});

describe("getInitialPair()", () => {
	it("takes the talents from the f and s URL parameters", () => {
		expect(selection.getInitialPair("?f=gura&s=kiara")).toEqual(["gura", "kiara"]);
	});

	it("shows the same talent twice if the URL says so", () => {
		expect(selection.getInitialPair("?f=gura&s=gura")).toEqual(["gura", "gura"]);
	});

	// A random talent matches a given one about once in 78 calls, so this many calls show it for sure.
	it.each(["?f=gura", "?f=gura&s=nobody"])("picks another random second talent for '%s'", (search) => {
		for (let i = 0; i < 3000; i++) {
			const [first, second] = selection.getInitialPair(search);
			expect(first).toBe("gura");
			expect(talentIds).toContain(second);
			expect(second).not.toBe("gura");
		}
	});

	it.each(["?s=kiara", "?f=nobody&s=kiara"])("picks another random first talent for '%s'", (search) => {
		for (let i = 0; i < 3000; i++) {
			const [first, second] = selection.getInitialPair(search);
			expect(talentIds).toContain(first);
			expect(first).not.toBe("kiara");
			expect(second).toBe("kiara");
		}
	});

	it("picks two different random talents for unknown ids", () => {
		for (let i = 0; i < 100; i++) {
			const [first, second] = selection.getInitialPair("?f=nobody&s=");
			expect(talentIds).toContain(first);
			expect(talentIds).toContain(second);
			expect(first).not.toBe(second);
		}
	});
});

describe("updatePairParams()", () => {
	it("sets both parameters to the picked talents", () => {
		expect(selection.updatePairParams("?f=gura&s=kiara", ["ina", "ame"])).toBe("?f=ina&s=ame");
	});

	it("fills in empty parameters", () => {
		expect(selection.updatePairParams("?f=&s", ["ina", "ame"])).toBe("?f=ina&s=ame");
	});

	it("adds the other parameter if only one is there", () => {
		expect(selection.updatePairParams("?f=gura", ["ina", "ame"])).toBe("?f=ina&s=ame");
		expect(selection.updatePairParams("?s", ["ina", "ame"])).toBe("?s=ame&f=ina");
	});

	it("leaves the URL alone if neither is there", () => {
		expect(selection.updatePairParams("", ["ina", "ame"])).toBe("");
		expect(selection.updatePairParams("?edit", ["ina", "ame"])).toBe("?edit");
	});

	it("keeps other parameters", () => {
		const params = new URLSearchParams(selection.updatePairParams("?f=gura&edit", ["ina", "ame"]));
		expect([...params.keys()]).toEqual(["f", "edit", "s"]);
	});
});
