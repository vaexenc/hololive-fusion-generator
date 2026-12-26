import {describe, expect, it} from "vitest";
import * as util from "../src/lib/util.ts";

describe("calculateVariations()", () => {
	it("seems to work", () => {
		expect(util.calculateVariations(6)).toBe(30);
		expect(util.calculateVariations(10)).toBe(90);
		expect(util.calculateVariations(43)).toBe(1806);
	});
});

describe("getRandomInt()", () => {
	it("returns 0 when argument is 0", () => {
		for (let i = 0; i < 100; i++) expect(util.getRandomInt(0)).toBe(0);
	});

	it("returns 0 when argument is 1", () => {
		for (let i = 0; i < 100; i++) expect(util.getRandomInt(1)).toBe(0);
	});

	it("doesn't return anything >= 5 when argument is 5", () => {
		for (let i = 0; i < 100; i++) expect(util.getRandomInt(5)).toBeLessThan(5);
	});
});

describe("getRandomExcept()", () => {
	it("picks each item that isn't excluded, and no other", () => {
		const picked = new Set<string | undefined>();
		for (let i = 0; i < 1000; i++) picked.add(util.getRandomExcept(["a", "b", "c", "d", "e"], ["b", "e"]));
		expect([...picked].sort()).toEqual(["a", "c", "d"]);
	});

	it("picks the only item left", () => {
		for (let i = 0; i < 100; i++) expect(util.getRandomExcept([0, 1, 2], [1, 2])).toBe(0);
	});

	it("returns undefined when no item is left", () => {
		expect(util.getRandomExcept(["a"], ["a"])).toBeUndefined();
		expect(util.getRandomExcept([], [])).toBeUndefined();
	});
});

describe("mod()", () => {
	it("returns 0 when mod(0, 10)", () => {
		expect(util.mod(0, 10)).toBe(0);
	});

	it("returns 5 when mod(5, 10)", () => {
		expect(util.mod(5, 10)).toBe(5);
	});

	it("returns 0 when mod(10, 10)", () => {
		expect(util.mod(10, 10)).toBe(0);
	});

	it("returns 0 when mod(30, 10)", () => {
		expect(util.mod(30, 10)).toBe(0);
	});

	it("returns 9 when mod(-1, 10)", () => {
		expect(util.mod(-1, 10)).toBe(9);
	});

	it("returns 1 when mod(-9, 10)", () => {
		expect(util.mod(-9, 10)).toBe(1);
	});

	it("returns 0 when mod(-20, 10)", () => {
		expect(util.mod(-20, 10)).toBe(0);
	});

	it("returns 6 when mod(-34, 10)", () => {
		expect(util.mod(-34, 10)).toBe(6);
	});
});

describe("clamp()", () => {
	it("keeps a value inside the range and moves one outside to the nearest end", () => {
		expect(util.clamp(3, 0, 10)).toBe(3);
		expect(util.clamp(-3, 0, 10)).toBe(0);
		expect(util.clamp(13, 0, 10)).toBe(10);
	});

	it.each([-20, -3, 5])("returns min for %i when max is below min", (value) => {
		expect(util.clamp(value, 0, -10)).toBe(0);
	});
});

describe("degToRad()", () => {
	it("converts degrees to radians", () => {
		expect(util.degToRad(180)).toBe(Math.PI);
		expect(util.degToRad(-90)).toBe(-Math.PI / 2);
	});
});
