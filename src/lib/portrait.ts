// Puts a drawn fusion onto white, at the size it is needed.
import {createCanvas, get2d} from "./canvas.ts";

/** The width and height of a full-size portrait. */
export const portraitSize = 1000;

/**
 * The sizes to go through when shrinking a square picture, from large to small, without the last one. They end at
 * twice the target size or less. Browsers that ignore imageSmoothingQuality (Firefox) skip pixels when they shrink a
 * picture further at once. All steps after the first are exact halves, which keeps small sizes sharp.
 */
export function getShrinkSteps(size: number, targetSize: number): number[] {
	const steps: number[] = [];
	for (let step = targetSize * 2; step < size; step *= 2) steps.unshift(step);
	return steps;
}

/** Makes the canvas `size` pixels wide and high and draws the fusion, which is square too, onto white. */
export function paintPortrait(canvas: HTMLCanvasElement, fusion: HTMLCanvasElement, size: number): void {
	let picture = fusion;
	for (const step of getShrinkSteps(fusion.width, size)) {
		const smaller = createCanvas(step, step);
		const ctx = get2d(smaller);
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(picture, 0, 0, step, step);
		picture = smaller;
	}

	canvas.width = size;
	canvas.height = size;
	const ctx = get2d(canvas);
	ctx.fillStyle = "white";
	ctx.fillRect(0, 0, size, size);
	ctx.imageSmoothingQuality = "high";
	ctx.drawImage(picture, 0, 0, size, size);
}

/** The fusion on white, on a new canvas that is `size` pixels wide and high. */
export function createPortrait(fusion: HTMLCanvasElement, size: number): HTMLCanvasElement {
	const canvas = createCanvas(size, size);
	paintPortrait(canvas, fusion, size);
	return canvas;
}

/** The fusion on white as a full-size PNG, however small the page shows it. */
export function createPng(fusion: HTMLCanvasElement): Promise<Blob> {
	const portrait = createPortrait(fusion, portraitSize);
	return new Promise((resolve, reject) => {
		portrait.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The canvas gave no image"))));
	});
}
