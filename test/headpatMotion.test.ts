import {describe, expect, test} from "vitest";
import type {Point} from "../src/lib/face.ts";
import {getHead} from "../src/lib/head.ts";
import {HeadpatMotion} from "../src/lib/headpatMotion.ts";
import {getTalentById} from "../src/lib/talent.ts";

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
