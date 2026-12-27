import {describe, expect, test} from "vitest";
import {getHead, getVisibility, isOnHead} from "../src/lib/head.ts";
import {getTalentById, getTalentIdsEnabled} from "../src/lib/talent.ts";

const head = getHead(getTalentById("gura").second);
const middle = {x: head.area.x, y: head.area.y};

describe("getHead", () => {
	test.each(getTalentIdsEnabled())("finds %s's head on the portrait", (id) => {
		const {area} = getHead(getTalentById(id).second);
		expect(area.x).toBeGreaterThan(0.3);
		expect(area.x).toBeLessThan(0.7);
		expect(area.y).toBeGreaterThan(0);
		expect(area.y).toBeLessThan(0.5);
	});

	test("turns the head's position with its tilt", () => {
		// Sora's face is near the middle, but her faceCenterX is 0.38 in the rotated frame.
		const sora = getHead(getTalentById("sora").second);
		expect(sora.area.x).toBeCloseTo(0.42, 1);
		expect(sora.tilt).toBeLessThan(0);
	});
});

test("the hand touches the head on it and a little way outside", () => {
	const {area} = head;
	expect(isOnHead(middle, head)).toBe(true);
	expect(isOnHead({x: area.x + 1.1 * area.radiusX, y: area.y}, head)).toBe(true);
	expect(isOnHead({x: area.x + 1.3 * area.radiusX, y: area.y}, head)).toBe(false);
	expect(isOnHead({x: area.x, y: area.y + 1.3 * area.radiusY}, head)).toBe(false);
});

test("the hand fades out below the eyes, sooner than above the head", () => {
	const {unit} = head;
	// The eyes are 1.9 units below the middle of the area.
	const at = (y: number) => getVisibility({x: middle.x, y: middle.y + y * unit}, head);
	expect(at(1.9)).toBeCloseTo(1);
	expect(at(2.25)).toBeCloseTo(0.5);
	expect(at(2.7)).toBe(0);
	expect(at(-2.2)).toBe(1);
	expect(at(-2.7)).toBeGreaterThan(0.5);
});
