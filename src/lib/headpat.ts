import type {DrawSecond} from "./talent.ts";

/** A position on a portrait, in fractions of its size. */
export interface Point {
	x: number;
	y: number;
}

/** Where the head is on a portrait. Lengths are fractions of the portrait's size. */
export interface Head {
	/** The height from the eyes to the mouth. The other measures are multiples of it, which fits every talent. */
	unit: number;
	/** The head's tilt in degrees, clockwise. */
	tilt: number;
	/** The area that can be patted: an ellipse from above the hair to the forehead, tilted with the head. */
	area: Point & {radiusX: number; radiusY: number};
}

function rotate({x, y}: Point, degrees: number): Point {
	const angle = (degrees * Math.PI) / 180;
	return {x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle)};
}

function clamp(value: number, min: number, max: number): number {
	return Math.min(Math.max(value, min), max);
}

/** How far the eyes are below the middle of the head's area, in multiples of the head's unit. */
const eyeLevel = 1.9;

/** Finds the head from the face positions of the talent who lends the body. */
export function getHead({faceCenterX, rotation = 0, eyes, mouth}: DrawSecond): Head {
	const unit = mouth.y - eyes.y;
	// Face positions are in a frame that is rotated around the portrait's top-left corner.
	const onCenterLine = (y: number) => rotate({x: faceCenterX, y}, rotation);
	return {
		unit,
		tilt: rotation,
		area: {...onCenterLine(eyes.y - eyeLevel * unit), radiusX: 1.9 * unit, radiusY: 1.4 * unit},
	};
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

/** How far the hair around the hand gives way, in multiples of the head's unit. Beyond twice this, it stays still. */
const dentRadius = 0.8;

/** How far the hair goes down under a hand that presses with this depth, at `x` and `y` away from it. */
export function getPush(x: number, y: number, depth: number, unit: number): number {
	const radius = dentRadius * unit;
	return 0.04 * unit * depth * Math.exp(-(x * x + y * y) / (radius * radius));
}

/** Draws the portrait with a dent in the hair under the hand. The portrait has the size of the canvas. */
export function drawDented(
	ctx: CanvasRenderingContext2D,
	portrait: HTMLCanvasElement,
	{unit}: Head,
	hand: Point,
	depth: number,
): void {
	const size = portrait.width;
	ctx.drawImage(portrait, 0, 0);
	if (!depth) return;

	// Around the hand, the portrait moves in small tiles. Their sides are on whole pixels, so no seams show.
	const reach = 2 * dentRadius * unit * size;
	const width = Math.max(1, Math.round(size / 300));
	const height = Math.max(1, Math.round(reach / 8));
	const left = Math.max(Math.floor(hand.x * size - reach), 0);
	const right = Math.min(hand.x * size + reach, size);
	const top = Math.max(Math.floor(hand.y * size - reach), 0);
	const bottom = Math.min(hand.y * size + reach, size);
	for (let x = left; x < right; x += width) {
		const fromHandX = (x + width / 2) / size - hand.x;
		const getNewY = (y: number) => y + getPush(fromHandX, y / size - hand.y, depth, unit) * size;
		for (let y = top; y < bottom; y += height) {
			const newY = getNewY(y);
			// Tiles reach a pixel under the one below, as their upper and lower edges are between pixels.
			ctx.drawImage(portrait, x, y, width, height + 1, x, newY, width, getNewY(y + height) - newY + 1);
		}
	}
}

/** Even a quick click presses the head for this long, in seconds. */
const minPressDuration = 0.25;
/** How long the eyes stay closed after the hand has left, in seconds. */
const afterglowDuration = 0.7;

/** Moves the hand and the head during a headpat. Time only passes in `step()`. */
export class HeadpatMotion {
	/** Where the middle of the hand is. While the pointer holds it, it is exactly at the pointer, on the head or not. */
	hand: Point;
	/** How far the hand is lifted, from 0 (down) to 1 (gone). */
	lift = 1;
	/** How far the hair is pushed down: 1 is fully. It swings slightly below 0 when the hand lets go. */
	depth = 0;
	/** How far the hand leans into its movement, in degrees. */
	lean = 0;

	private readonly head: Head;
	private readonly onPat: (hand: Point) => void;
	private lastHand: Point;
	private depthSpeed = 0;
	private time = 0;
	private isHeld = false;
	/** The hand stays at least until then. */
	private stayUntil = 0;
	private happyUntil = 0;
	/** How far the hand still has to rub until the next pat. The first pat counts when the hand touches the head. */
	private untilNextPat = 0;
	private nextPatTime = 0;

	/** `onPat` is called for each pat: when the hand touches the head, and again and again while it rubs. */
	constructor(head: Head, onPat: (hand: Point) => void) {
		this.head = head;
		this.onPat = onPat;
		this.hand = this.lastHand = {x: head.area.x, y: head.area.y};
	}

	press(point: Point): void {
		this.isHeld = true;
		this.stayUntil = this.time + minPressDuration;
		this.hand = this.lastHand = point;
	}

	move(point: Point): void {
		if (this.isHeld) this.hand = point;
	}

	release(): void {
		this.isHeld = false;
	}

	/** How visible the hand is, from 0 to 1. It fades out when it lifts, and when it gets too far from the head. */
	get handOpacity(): number {
		return (1 - this.lift) * getVisibility(this.hand, this.head);
	}

	get isHappy(): boolean {
		return this.time < this.happyUntil;
	}

	get isOver(): boolean {
		const isStill = Math.abs(this.depth) < 0.01 && Math.abs(this.depthSpeed) < 0.1;
		return !this.isDown && !this.isHappy && this.lift === 1 && isStill;
	}

	private get isDown(): boolean {
		return this.isHeld || this.time < this.stayUntil;
	}

	private get isTouching(): boolean {
		return this.isDown && this.lift === 0 && getContact(this.hand, this.head) > 0.5;
	}

	/** Moves everything on by this many seconds. */
	step(seconds: number): void {
		if (seconds <= 0) return;
		// Small steps keep the spring stable when frames are slow.
		const count = Math.ceil(seconds / 0.01);
		for (let i = 0; i < count; i++) this.stepOnce(seconds / count);

		const {unit} = this.head;
		const moved = {x: this.hand.x - this.lastHand.x, y: this.hand.y - this.lastHand.y};
		this.lastHand = this.hand;
		const lean = clamp((0.6 * moved.x) / unit / seconds, -7, 7);
		this.lean += (lean - this.lean) * (1 - Math.exp(-seconds / 0.08));

		if (!this.isTouching) {
			this.untilNextPat = 0;
			return;
		}
		this.happyUntil = this.time + afterglowDuration;
		this.untilNextPat -= Math.hypot(moved.x, moved.y);
		if (this.untilNextPat > 0 || this.time < this.nextPatTime) return;
		this.untilNextPat = 1.2 * unit;
		this.nextPatTime = this.time + 0.12;
		this.onPat(this.hand);
	}

	private stepOnce(seconds: number): void {
		this.time += seconds;
		this.lift = clamp(this.lift + (this.isDown ? -seconds / 0.07 : seconds / 0.18), 0, 1);
		const target = this.isDown && this.lift === 0 ? getContact(this.hand, this.head) : 0;
		this.depthSpeed += (400 * (target - this.depth) - 28 * this.depthSpeed) * seconds;
		this.depth += this.depthSpeed * seconds;
	}
}
