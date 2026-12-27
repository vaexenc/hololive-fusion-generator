import {expect, test} from "vitest";
import {getTalentById, getTalentIdsEnabled, paletteTypes, type Levels, type Palette} from "../src/lib/talent.ts";
import {applyMask, createRamp, standardLevels} from "../src/lib/tonal.ts";

const enabledIds = getTalentIdsEnabled();

// The types already require seven colors per palette and seven levels from 0 to 255 per mask.
test.each(enabledIds)("%s has valid palette colors and increasing mask levels", (id) => {
	const {first, second} = getTalentById(id);
	for (const type of paletteTypes) {
		const palettes = first.palettes[type];
		expect(palettes.length).toBeGreaterThan(0);
		for (const colors of palettes) {
			for (const color of colors) expect(color).toMatch(/^#[a-f0-9]{6}$/i);
		}
		for (const {levels = standardLevels} of second.masks[type] ?? []) {
			expect(levels.every((v, i) => !i || v > levels[i - 1])).toBe(true);
		}
	}
});

test("interpolates between the specified ink, midtone and highlight colors", () => {
	const levels: Levels = [0, 100, 128, 166, 210, 230, 255];
	const ramp = createRamp({levels}, ["#000000", "#006496", "#808080", "#a6a6a6", "#d2d2d2", "#e6e6e6", "#ffffff"]);
	expect([...ramp.slice(150, 153)]).toEqual([0, 50, 75]);
	expect([...ramp.slice(300, 303)]).toEqual([0, 100, 150]);
	expect([...ramp.slice(-3)]).toEqual([255, 255, 255]);
});

test("colors by the lightness of the mask and preserves silhouette alpha", () => {
	const pixels = new Uint8ClampedArray([10, 30, 40, 255, 0, 0, 0, 128, 22, 33, 44, 255]);
	const mask = [200, 30, 0, 255, 255, 255, 255, 128, 255, 255, 255, 0];
	// Every gray is at its own lightness in the standard levels, so the ramp doesn't change any.
	const grays: Palette = ["#000000", "#2d2d2d", "#5b5b5b", "#808080", "#a6a6a6", "#d2d2d2", "#ffffff"];
	applyMask(pixels, mask, createRamp({}, grays));
	expect([...pixels]).toEqual([100, 100, 100, 255, 255, 255, 255, 128, 22, 33, 44, 255]);
});

test("limits near-white highlight contrast without changing the shadows", () => {
	const levels: Levels = [0, 86, 172, 245, 253, 254, 255];
	const colors: Palette = ["#000000", "#202020", "#404040", "#646464", "#969696", "#cccccc", "#fafafa"];
	const full = createRamp({levels}, colors);
	const soft = createRamp({levels, highlightLimit: 0.2}, colors);
	expect(soft.slice(0, 246 * 3)).toEqual(full.slice(0, 246 * 3));
	expect([...soft.slice(-3)]).toEqual([130, 130, 130]);
});
