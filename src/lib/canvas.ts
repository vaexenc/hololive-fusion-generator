export function get2d(canvas: HTMLCanvasElement, settings?: CanvasRenderingContext2DSettings) {
	return canvas.getContext("2d", settings)!;
}

export function createCanvas(width: number, height: number): HTMLCanvasElement {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return canvas;
}

export function toPng(canvas: HTMLCanvasElement): Promise<Blob> {
	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The canvas gave no image"))));
	});
}
