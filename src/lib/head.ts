// Where the head is on a portrait, and how close the hand of a headpat is to it.
import {getPointOnPortrait, rotate, type Point} from "./face.ts";
import type {DrawSecond} from "./talent.ts";
import {clamp} from "./util.ts";

/** Where the head is on a portrait. Lengths are fractions of the portrait's size. */
export interface Head {
	/** The height from the eyes to the mouth. The other measures are multiples of it, which fits every talent. */
	unit: number;
	/** The head's tilt in degrees, clockwise. */
	tilt: number;
	/** The area that can be patted: an ellipse from above the hair to the forehead, tilted with the head. */
	area: Point & {radiusX: number; radiusY: number};
}

/** How far the eyes are below the middle of the head's area, in multiples of the head's unit. */
const eyeLevel = 1.9;

/** Finds the head from the face positions of the talent who lends the body. */
export function getHead(second: DrawSecond): Head {
	const {faceCenterX, rotation = 0, eyes, mouth} = second;
	const unit = mouth.y - eyes.y;
	const middle = getPointOnPortrait({x: faceCenterX, y: eyes.y - eyeLevel * unit}, second);
	return {unit, tilt: rotation, area: {...middle, radiusX: 1.9 * unit, radiusY: 1.4 * unit}};
}

/** Where a point is from the middle of the head's area, as if the head was upright. */
function getFromMiddle({x, y}: Point, {area, tilt}: Head): Point {
	return rotate({x: x - area.x, y: y - area.y}, -tilt);
}

/** How far a point is from the middle of the head's area: 1 is on its edge, 2 is twice as far out. */
function getDistance(point: Point, head: Head): number {
	const {x, y} = getFromMiddle(point, head);
	return Math.hypot(x / head.area.radiusX, y / head.area.radiusY);
}

/** How visible a hand at this point is. It fades out away from the head, and sooner below the eyes. */
export function getVisibility(hand: Point, head: Head): number {
	const belowEyes = getFromMiddle(hand, head).y / head.unit - eyeLevel;
	return clamp(Math.min((2.5 - getDistance(hand, head)) / 0.9, 1 - belowEyes / 0.7), 0, 1);
}

/** How firmly a hand at this point touches the head: 1 on it, fading to 0 a little way outside. */
export function getContact(point: Point, head: Head): number {
	return clamp((1.4 - getDistance(point, head)) / 0.4, 0, 1);
}
