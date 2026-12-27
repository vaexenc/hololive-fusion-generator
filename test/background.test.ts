import {describe, expect, it, vi} from "vitest";
import {getRandomDifferentBackgroundIndex, stepBackgroundIndex} from "../src/lib/background.ts";

const images = vi.hoisted((): string[] => []);
vi.mock("../src/lib/backgroundImages.ts", () => ({backgroundImages: images}));

describe("stepBackgroundIndex()", () => {
	it("moves through the backgrounds and wraps around", () => {
		images.splice(0, Infinity, "bg1.webp", "bg2.webp", "bg3.webp");
		expect(stepBackgroundIndex(0, 1)).toBe(1);
		expect(stepBackgroundIndex(2, 1)).toBe(0);
		expect(stepBackgroundIndex(0, -1)).toBe(2);
	});
});

describe("getRandomDifferentBackgroundIndex()", () => {
	it("picks every background but the current one", () => {
		images.splice(0, Infinity, "bg1.webp", "bg2.webp", "bg3.webp");
		const picked = new Set<number>();
		for (let i = 0; i < 1000; i++) picked.add(getRandomDifferentBackgroundIndex(1));
		expect([...picked].sort()).toEqual([0, 2]);
	});

	it("keeps the current background if it is the only one", () => {
		images.splice(0, Infinity, "bg1.webp");
		expect(getRandomDifferentBackgroundIndex(0)).toBe(0);
	});
});
