import {describe, expect, it} from "vitest";
import {getShrinkSteps} from "../src/lib/portrait.ts";

describe("getShrinkSteps()", () => {
	it("halves down to twice the target size", () => {
		expect(getShrinkSteps(1000, 97)).toEqual([776, 388, 194]);
	});

	it("has no steps when the target is at least half the size", () => {
		for (const target of [500, 750, 1000, 1500]) expect(getShrinkSteps(1000, target)).toEqual([]);
	});
});
