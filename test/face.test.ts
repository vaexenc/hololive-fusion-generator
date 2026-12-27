import {describe, expect, it} from "vitest";
import {getPointOnPortrait, rotate} from "../src/lib/face.ts";
import {getTalentById} from "../src/lib/talent.ts";

describe("rotate()", () => {
	it("turns clockwise around the top-left corner, as y points down", () => {
		const {x, y} = rotate({x: 0.5, y: 0}, 90);
		expect(x).toBeCloseTo(0);
		expect(y).toBeCloseTo(0.5);
	});
});

describe("getPointOnPortrait()", () => {
	it("finds Sora's mouth, whose position is in a rotated frame", () => {
		const {second} = getTalentById("sora");
		// Measured on the image. The guide has the same example.
		const {x, y} = getPointOnPortrait({x: second.faceCenterX, y: second.mouth.y}, second);
		expect(x).toBeCloseTo(0.4845, 3);
		expect(y).toBeCloseTo(0.517, 3);
	});

	it("leaves positions of an upright head as they are", () => {
		expect(getPointOnPortrait({x: 0.4, y: 0.6}, getTalentById("gura").second)).toEqual({x: 0.4, y: 0.6});
	});
});
