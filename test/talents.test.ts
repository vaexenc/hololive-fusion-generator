// Checks what the types can't. scripts/validate-talent.py checks the images.
import {describe, expect, it} from "vitest";
import {getTalentById, getTalentIdsAll, paletteTypes} from "../src/lib/talent.ts";

describe.each(getTalentIdsAll())("%s", (id) => {
	const {name, first, second} = getTalentById(id);

	it("has every part of the name, in lowercase where it has to be", () => {
		// A talent with a single name has no last name.
		const isSingleName = !name.last && !name.lastBefore && !name.lastAfter;
		const parts = isSingleName ? ["first"] : ["last", "first"];
		for (const part of parts as ("last" | "first")[]) {
			const full = name[part];
			const before = name[`${part}Before`];
			const after = name[`${part}After`];
			for (const text of [full, before, after]) expect(text).not.toBe("");
			// Capitals further inside are part of the name: "iRyS".
			expect(full[0]).toBe(full[0].toLowerCase());
			expect(before).toBe(before.toLowerCase());
			// The end of a single name keeps the name's capitals: "RyS".
			if (isSingleName && full.toLowerCase().includes(after.toLowerCase())) expect(full).toContain(after);
			else expect(after).toBe(after.toLowerCase());
		}
	});

	it("has a mouth image", () => {
		const {hasSub, hasAdd, hasCutout} = first.mouth;
		expect(hasSub || hasAdd || hasCutout).toBe(true);
	});

	it("has the eye's outer corner left of the inner one", () => {
		const {xLeft, xRight} = first.eyes;
		expect(xLeft).toBeGreaterThanOrEqual(0);
		expect(xLeft).toBeLessThan(xRight);
		expect(xRight).toBeLessThanOrEqual(1);
	});

	it("has valid colors, with at least one palette of each kind", () => {
		for (const type of paletteTypes) {
			expect(first.palettes[type]).not.toHaveLength(0);
			const maskPalettes = (second.masks[type] ?? []).map(({palette = []}) => palette);
			for (const color of [...first.palettes[type], ...maskPalettes].flat())
				expect(color).toMatch(/^#[a-f0-9]{6}$/i);
		}
	});

	it("has increasing mask levels", () => {
		for (const {levels = []} of paletteTypes.flatMap((type) => second.masks[type] ?? [])) {
			expect(levels).toEqual([...new Set(levels)].sort((a, b) => a - b));
		}
	});
});
