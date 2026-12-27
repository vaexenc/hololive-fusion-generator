// The face positions of a talent (`DrawSecond`) are in a frame that is rotated with the head, around the portrait's
// top-left corner. Only the functions here turn between that frame and the portrait's own.
import type {DrawSecond} from "./talent.ts";
import {degToRad} from "./util.ts";

/** A position on a portrait, in fractions of its size. */
export interface Point {
	x: number;
	y: number;
}

/** Turns a point clockwise around the top-left corner. */
export function rotate({x, y}: Point, degrees: number): Point {
	const angle = degToRad(degrees);
	return {x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle)};
}

/** Where a face position is on the portrait. */
export function getPointOnPortrait(facePosition: Point, {rotation = 0}: DrawSecond): Point {
	return rotate(facePosition, rotation);
}

/** Turns a canvas with a portrait, so that things drawn at face positions land in the right place. */
export function turnToFace(ctx: CanvasRenderingContext2D, {rotation = 0}: DrawSecond): void {
	ctx.rotate(degToRad(rotation));
}

/** Turns an empty canvas, so that a portrait drawn on it has its face upright, with everything at its face position. */
export function turnUpright(ctx: CanvasRenderingContext2D, {rotation = 0}: DrawSecond): void {
	ctx.rotate(degToRad(-rotation));
}

/** A side of the face, as seen on the portrait. */
export type FaceSide = "left" | "right";

/** The sides of the face that show an eye. */
export function getEyeSides({eyes: {sides}}: DrawSecond): FaceSide[] {
	return sides === "both" ? ["left", "right"] : [sides];
}

/**
 * Calls `draw` for each side of the face that shows an eye, on a canvas that is turned to the face. The origin is then
 * the eye's inner corner, and the right side is mirrored, so that `draw` always draws a left eye.
 */
export function forEachEye(ctx: CanvasRenderingContext2D, second: DrawSecond, draw: (side: FaceSide) => void): void {
	const {width, height} = ctx.canvas;
	for (const side of getEyeSides(second)) {
		ctx.save();
		ctx.translate(width * second.faceCenterX, height * second.eyes.y);
		if (side === "right") ctx.scale(-1, 1);
		ctx.translate(-width * second.eyes.faceCenterXToEyeDistance, 0);
		draw(side);
		ctx.restore();
	}
}
