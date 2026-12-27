import {describe, expect, it} from "vitest";
import {getPlanUrls, planFusion} from "../src/lib/fusionPlan.ts";
import {getTalentById} from "../src/lib/talent.ts";

describe("planFusion()", () => {
	it("takes the features from the first talent and the body from the second", () => {
		const {tonalBase, mouth, nose, eyes, masks} = planFusion("kiara", "gura");
		for (const {url} of [...mouth, ...nose, ...eyes]) expect(url).toMatch(/^\/images\/talents\/kiara\//);
		expect(tonalBase).toBe("/images/talents/gura/tonal-base.webp");
		for (const {url} of masks) expect(url).toMatch(/^\/images\/talents\/gura\/(hair|body)-\d\.webp$/);
	});

	it("gives a body the first talent's palettes, starting over when it has more masks", () => {
		const {hair} = getTalentById("niko").first.palettes;
		expect(hair).toHaveLength(2);
		const masks = planFusion("niko", "coco").masks.filter(({url}) => url.includes("/hair-"));
		expect(masks.map(({palette}) => palette)).toEqual([hair[0], hair[1], hair[0]]);
	});

	it("keeps the palette of a mask that has its own, such as the frame of Niko's glasses", () => {
		const {masks} = planFusion("aki", "niko");
		const fixed = masks.filter(({mask}) => mask.palette);
		expect(fixed.length).toBeGreaterThan(0);
		for (const {mask, palette} of fixed) expect(palette).toBe(mask.palette);
	});
});

describe("getPlanUrls()", () => {
	it("lists every image of the plan", () => {
		const plan = planFusion("kiara", "gura");
		const {length} = [...plan.mouth, ...plan.nose, ...plan.eyes, ...plan.masks];
		expect(getPlanUrls(plan)).toHaveLength(1 + length);
		expect(getPlanUrls(plan)).toContain(plan.tonalBase);
	});
});
