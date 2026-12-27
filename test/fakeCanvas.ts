// Stands in for the browser's images and canvases, which Node doesn't have. The canvases have no pixels, but they record
// what is drawn on them and where.
import {vi} from "vitest";
import type {Point} from "../src/lib/face.ts";

interface DrawnImage {
	/** The image's name, without its folder and ".webp". */
	name: string;
	blend: string;
	/** Where a point of the image, in fractions of its size, is on the canvas, in fractions of the canvas. */
	locate: (point: Point) => Point;
}

type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];

function multiply([a, b, c, d, e, f]: Matrix, [a2, b2, c2, d2, e2, f2]: Matrix): Matrix {
	return [
		a * a2 + c * b2,
		b * a2 + d * b2,
		a * c2 + c * d2,
		b * c2 + d * d2,
		a * e2 + c * f2 + e,
		b * e2 + d * f2 + f,
	];
}

class FakeContext {
	readonly canvas: FakeCanvas;
	globalCompositeOperation = "source-over";
	private matrix: Matrix = [1, 0, 0, 1, 0, 0];
	private readonly saved: {matrix: Matrix; blend: string}[] = [];

	constructor(canvas: FakeCanvas) {
		this.canvas = canvas;
	}

	save(): void {
		this.saved.push({matrix: this.matrix, blend: this.globalCompositeOperation});
	}
	restore(): void {
		({matrix: this.matrix, blend: this.globalCompositeOperation} = this.saved.pop()!);
	}
	resetTransform(): void {
		this.matrix = [1, 0, 0, 1, 0, 0];
	}
	translate(x: number, y: number): void {
		this.matrix = multiply(this.matrix, [1, 0, 0, 1, x, y]);
	}
	scale(x: number, y: number): void {
		this.matrix = multiply(this.matrix, [x, 0, 0, y, 0, 0]);
	}
	rotate(angle: number): void {
		this.matrix = multiply(this.matrix, [
			Math.cos(angle),
			Math.sin(angle),
			-Math.sin(angle),
			Math.cos(angle),
			0,
			0,
		]);
	}

	drawImage(
		image: FakeImage | FakeCanvas,
		left: number,
		top: number,
		width = image.width,
		height = image.height,
	): void {
		const {matrix, canvas} = this;
		canvas.drawn.push({
			name: image instanceof FakeImage ? image.name : "canvas",
			blend: this.globalCompositeOperation,
			locate({x, y}) {
				const [, , , , e, f] = multiply(matrix, [1, 0, 0, 1, left + x * width, top + y * height]);
				return {x: e / canvas.width, y: f / canvas.height};
			},
		});
	}
	getImageData() {
		return {data: new Uint8ClampedArray()};
	}
	putImageData(): void {
		this.canvas.drawn.push({name: "recolored pixels", blend: "copy", locate: (point) => point});
	}

	// Shapes aren't recorded.
	createRadialGradient() {
		return {addColorStop() {}};
	}
	beginPath(): void {}
	moveTo(): void {}
	quadraticCurveTo(): void {}
	bezierCurveTo(): void {}
	rect(): void {}
	fillRect(): void {}
	fill(): void {}
	clip(): void {}
}

export class FakeCanvas {
	width = 0;
	height = 0;
	readonly drawn: DrawnImage[] = [];
	private readonly context = new FakeContext(this);

	getContext(): FakeContext {
		return this.context;
	}
}

class FakeImage {
	onload?: () => void;
	name = "";
	width = 1000;
	height = 1000;

	set src(url: string) {
		this.name = url.slice(url.lastIndexOf("/") + 1, -".webp".length);
		// Features have images of their own size.
		if (/^(mouth|nose|eye)/.test(this.name)) [this.width, this.height] = [200, 120];
		queueMicrotask(() => this.onload?.());
	}
}

/** Has the drawing code use the stand-ins. `vi.unstubAllGlobals()` ends it. */
export function stubCanvas(): void {
	vi.stubGlobal("document", {createElement: () => new FakeCanvas()});
	vi.stubGlobal("Image", FakeImage);
}
