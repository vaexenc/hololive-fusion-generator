import {describe, expect, test} from "vitest";
import type {Point} from "../src/lib/face.ts";
import {getContact, getHead, getPush, getVisibility, HeadpatMotion} from "../src/lib/headpat.ts";
import {getTalentById, getTalentIdsEnabled} from "../src/lib/talent.ts";

const head = getHead(getTalentById("gura").second);
const middle = {x: head.area.x, y: head.area.y};

/** Runs the motion in frames until it is over, and returns the seconds that took. */
function finish(motion: HeadpatMotion): number {
	let frames = 0;
	while (!motion.isOver) {
		if (++frames > 600) throw new Error("the headpat never ends");
		motion.step(1 / 60);
	}
	return frames / 60;
}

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

test("the hand only touches the head on it", () => {
	const {area} = head;
	expect(getContact(middle, head)).toBe(1);
	expect(getContact({x: area.x + 1.2 * area.radiusX, y: area.y}, head)).toBeCloseTo(0.5);
	expect(getContact({x: area.x + 2 * area.radiusX, y: area.y}, head)).toBe(0);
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

test("the hair goes down most under the hand, and the face stays still", () => {
	const {unit} = head;
	const underHand = getPush(0, 0, 1, unit);
	expect(underHand).toBeGreaterThan(getPush(0.5 * unit, 0, 1, unit));
	// The eyes are 1.9 units below the middle of the area.
	expect(getPush(0, 1.9 * unit, 1, unit)).toBeLessThan(underHand / 100);
	expect(getPush(0, 0, 0, unit)).toBe(0);
});

describe("HeadpatMotion", () => {
	function createMotion() {
		const pats: Point[] = [];
		return {motion: new HeadpatMotion(head, (hand) => pats.push(hand)), pats};
	}

	test("a quick click pats once", () => {
		const {motion, pats} = createMotion();
		motion.press(middle);
		motion.release();
		motion.step(0.2);
		expect(motion.lift).toBe(0);
		expect(motion.depth).toBeGreaterThan(0.5);
		expect(motion.isHappy).toBe(true);
		finish(motion);
		expect(motion.lift).toBe(1);
		expect(pats).toHaveLength(1);
	});

	test("goes on while pressed, and pats again only when rubbing", () => {
		const {motion, pats} = createMotion();
		motion.press(middle);
		motion.step(5);
		expect(motion.isOver).toBe(false);
		expect(pats).toHaveLength(1);
		for (const side of [1, -1, 1]) {
			motion.move({x: middle.x + side * head.unit, y: middle.y});
			motion.step(0.3);
		}
		expect(pats).toHaveLength(3);
		motion.release();
		finish(motion);
	});

	test("the hand is exactly at the pointer, also off the head, where it doesn't pat", () => {
		const {motion, pats} = createMotion();
		motion.press(middle);
		motion.step(0.5);
		const far = {x: 3, y: -2};
		motion.move(far);
		expect(motion.hand).toEqual(far);
		expect(motion.handOpacity).toBe(0);
		motion.step(1.5);
		expect(motion.hand).toEqual(far);
		expect(motion.depth).toBeCloseTo(0);
		expect(motion.isHappy).toBe(false);
		expect(motion.isOver).toBe(false);
		expect(pats).toHaveLength(1);
		motion.move(middle);
		motion.step(0.5);
		expect(motion.handOpacity).toBe(1);
		expect(motion.isHappy).toBe(true);
		expect(pats).toHaveLength(2);
	});

	test("ignores the pointer when it isn't pressed", () => {
		const {motion} = createMotion();
		motion.move({x: 0, y: 0});
		motion.step(0.1);
		expect(motion.hand).toEqual(middle);
	});
});
