import {expect, test} from "vitest";
import {getPush} from "../src/lib/drawDented.ts";
import {getHead} from "../src/lib/head.ts";
import {getTalentById} from "../src/lib/talent.ts";

test("the hair goes down most under the hand, and the face stays still", () => {
	const {unit} = getHead(getTalentById("gura").second);
	const underHand = getPush(0, 0, 1, unit);
	expect(underHand).toBeGreaterThan(getPush(0.5 * unit, 0, 1, unit));
	// The eyes are 1.9 units below the middle of the area.
	expect(getPush(0, 1.9 * unit, 1, unit)).toBeLessThan(underHand / 100);
	expect(getPush(0, 0, 0, unit)).toBe(0);
});
