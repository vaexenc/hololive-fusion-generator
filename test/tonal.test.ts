import {expect, test} from "vitest";
import {getTalentById, getTalentIdsEnabled, paletteTypes} from "../src/lib/talent.ts";
import {applyMask, createRamp} from "../src/lib/tonal.ts";

const enabledIds = getTalentIdsEnabled();

test.each(enabledIds)("%s has a full tonal palette and lightness levels for each mask", (id) => {
	const {second, tonal} = getTalentById(id).draw;
	expect(tonal).toBeDefined();
	for (const type of paletteTypes) {
		const palette = tonal[type];
		if (palette) {
			expect(palette.length).toBeGreaterThan(0);
			for (const colors of palette) {
				expect(colors).toHaveLength(7);
				for (const color of colors) expect(color).toMatch(/^#[a-f0-9]{6}$/i);
			}
		}
		const masks = second[type];
		if (!masks) continue;
		const levelsList = tonal.levels[type]!;
		expect(levelsList).toHaveLength(masks.count);
		for (const levels of levelsList) {
			expect(levels).toHaveLength(7);
			expect(levels[0]).toBe(0);
			expect(levels[6]).toBe(255);
			expect(levels.every((v, i) => !i || v > levels[i - 1])).toBe(true);
		}
	}
});

test("interpolates between the specified ink, midtone and highlight colors", () => {
	const ramp = createRamp([0, 100, 255], ["#000000", "#006496", "#ffffff"]);
	expect([...ramp.slice(150, 153)]).toEqual([0, 50, 75]);
	expect([...ramp.slice(300, 303)]).toEqual([0, 100, 150]);
	expect([...ramp.slice(-3)]).toEqual([255, 255, 255]);
});

test("hair uses the original lightness above eyes and preserves silhouette alpha", () => {
	const pixels = new Uint8ClampedArray([10, 30, 40, 255, 0, 0, 0, 128, 22, 33, 44, 255]);
	const source = [200, 30, 0, 255, 255, 255, 255, 128, 255, 255, 255, 255];
	const mask = [0, 0, 0, 255, 0, 0, 0, 128, 0, 0, 0, 0];
	applyMask(pixels, source, mask, createRamp([0, 255], ["#000000", "#ffffff"]));
	expect([...pixels]).toEqual([100, 100, 100, 255, 255, 255, 255, 128, 22, 33, 44, 255]);
});

test("limits near-white highlight contrast without changing the shadows", () => {
	const levels = [0, 86, 172, 245, 253, 254, 255];
	const colors = ["#000000", "#202020", "#404040", "#646464", "#969696", "#cccccc", "#fafafa"];
	const full = createRamp(levels, colors);
	const soft = createRamp(levels, colors, 0.2);
	expect(soft.slice(0, 246 * 3)).toEqual(full.slice(0, 246 * 3));
	expect([...soft.slice(-3)]).toEqual([130, 130, 130]);
});
