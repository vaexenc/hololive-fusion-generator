export function get2d(canvas: HTMLCanvasElement, settings?: CanvasRenderingContext2DSettings) {
	return canvas.getContext("2d", settings)!;
}

export function createCanvas(width: number, height: number): HTMLCanvasElement {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return canvas;
}
