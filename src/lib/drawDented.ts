import type {Point} from "./face.ts";
import type {Head} from "./head.ts";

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
