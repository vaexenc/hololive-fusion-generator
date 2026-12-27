// These tests check what is drawn, in which order and where. How it looks is only visible in the browser.
// The features are Polka's, as her two eyes have an image each.
import {afterAll, beforeAll, describe, expect, it, vi} from "vitest";
import type {TalentId} from "../src/data/talents.ts";
import {drawFused} from "../src/lib/draw.ts";
import {drawHappyFused} from "../src/lib/drawHappy.ts";
import {getPointOnPortrait, type Point} from "../src/lib/face.ts";
import {getTalentById, getTalentIdsAll, replaceTalents} from "../src/lib/talent.ts";
import {stubCanvas, type FakeCanvas} from "./fakeCanvas.ts";

beforeAll(stubCanvas);
afterAll(() => {
	vi.unstubAllGlobals();
});

async function getDrawn(id1: TalentId, id2: TalentId, draw = drawFused) {
	return ((await draw(id1, id2)) as unknown as FakeCanvas).drawn;
}

function expectPoint(actual: Point, expected: Point): void {
	expect(actual.x).toBeCloseTo(expected.x, 6);
	expect(actual.y).toBeCloseTo(expected.y, 6);
}

describe("drawFused()", () => {
	it("draws the features onto the body, then recolors it, so that hair hangs over the eyes", async () => {
		const drawn = await getDrawn("polka", "gura");
		expect(drawn.map(({name, blend}) => [name, blend])).toEqual([
			["tonal-base", "source-over"],
			["mouth-blend-sub", "difference"],
			["mouth-blend-add", "lighter"],
			["nose-add", "lighter"],
			["nose-sub", "difference"],
			["eye-left", "source-over"],
			["eye-right", "source-over"],
			["recolored pixels", "copy"],
		]);
	});

	it("draws the eyes last on a body with the eyes on top", async () => {
		const names = (await getDrawn("polka", "coco")).map(({name}) => name);
		expect(names.slice(-3)).toEqual(["recolored pixels", "eye-left", "eye-right"]);
	});

	it("draws one eye on a face that shows only one", async () => {
		const names = (await getDrawn("polka", "marine")).map(({name}) => name);
		expect(names.filter((name) => name.startsWith("eye"))).toEqual(["eye-right"]);
	});

	it("draws from the data it started with if a talent is replaced while the images load", async () => {
		const polka = getTalentById("polka");
		const moved = structuredClone(polka);
		moved.first.mouth.y += 0.1;
		moved.first.eyes.y += 0.1;
		const locateFeatures = (drawn: FakeCanvas["drawn"]) =>
			drawn.map(({name, locate}) => [name, locate({x: 0, y: 0})]);
		const expected = locateFeatures(await getDrawn("polka", "gura"));
		const drawing = getDrawn("polka", "gura");
		replaceTalents({polka: moved});
		try {
			expect(locateFeatures(await drawing)).toEqual(expected);
			expect(locateFeatures(await getDrawn("polka", "gura"))).not.toEqual(expected);
		} finally {
			replaceTalents({polka});
		}
	});

	// Tilted heads are among them, such as Sora's.
	it.each(getTalentIdsAll())("puts the features at the face positions of %s", async (id) => {
		const {first} = getTalentById("polka");
		const {second} = getTalentById(id);
		const {faceCenterX, mouth, nose, eyes} = second;
		const drawn = await getDrawn("polka", id);
		const expectAt = (name: string, inImage: Point, facePosition: Point) => {
			const image = drawn.find((image) => image.name === name)!;
			expectPoint(image.locate(inImage), getPointOnPortrait(facePosition, second));
		};

		expectAt("mouth-blend-sub", first.mouth, {x: faceCenterX, y: mouth.y});
		expectAt(
			"mouth-blend-sub",
			{x: first.mouth.x + first.mouth.width / 2, y: first.mouth.y},
			{x: faceCenterX + mouth.width / 2, y: mouth.y},
		);
		expectAt("nose-sub", first.nose, {x: faceCenterX, y: nose.y});
		for (const side of eyes.onlySide ? [eyes.onlySide] : (["left", "right"] as const)) {
			const outward = side === "left" ? -1 : 1;
			const inner = faceCenterX + outward * eyes.faceCenterXToEyeDistance;
			// Eye images show a left eye, so their right end is at the nose.
			expectAt(`eye-${side}`, {x: first.eyes.xRight, y: first.eyes.y}, {x: inner, y: eyes.y});
			expectAt(
				`eye-${side}`,
				{x: first.eyes.xLeft, y: first.eyes.y},
				{x: inner + outward * eyes.width, y: eyes.y},
			);
		}
	});
});

describe("drawHappyFused()", () => {
	it("leaves out the eye images and keeps the rest", async () => {
		const names = (await getDrawn("polka", "gura")).map(({name}) => name);
		const happyNames = (await getDrawn("polka", "gura", drawHappyFused)).map(({name}) => name);
		expect(happyNames).toEqual(names.filter((name) => !name.startsWith("eye")));
	});
});
