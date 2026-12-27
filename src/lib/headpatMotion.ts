import type {Point} from "./face.ts";
import {getContact, getVisibility, type Head} from "./head.ts";
import {clamp} from "./util.ts";

/** Even a quick click presses the head for this long, in seconds. */
const minPressDuration = 0.25;
/** How long the eyes stay closed after the hand has left, in seconds. */
const afterglowDuration = 0.7;

/** Moves the hand and the head during a headpat. Time only passes in `step()`. */
export class HeadpatMotion {
	readonly head: Head;
	/** Where the middle of the hand is. While the pointer holds it, it is exactly at the pointer, on the head or not. */
	hand: Point;
	/** How far the hand is lifted, from 0 (down) to 1 (gone). */
	lift = 1;
	/** How far the hair is pushed down: 1 is fully. It swings slightly below 0 when the hand lets go. */
	depth = 0;
	/** How far the hand leans into its movement, in degrees. */
	lean = 0;
	/** Whether the pointer holds the hand. */
	isHeld = false;

	private readonly onPat: (hand: Point) => void;
	private lastHand: Point;
	private depthSpeed = 0;
	private time = 0;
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
