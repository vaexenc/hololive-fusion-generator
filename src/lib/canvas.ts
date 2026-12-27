export function get2d(canvas: HTMLCanvasElement, settings?: CanvasRenderingContext2DSettings) {
	return canvas.getContext("2d", settings)!;
}

export function createCanvas(width: number, height: number): HTMLCanvasElement {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return canvas;
}

/** An image that starts to load. */
export function createImage(url: string): HTMLImageElement {
	const image = new Image();
	image.src = url;
	return image;
}

const keptImages = new Map<string, HTMLImageElement>();

/**
 * Loads images ahead and keeps them, so that they show at once when they are used as backgrounds. Browsers forget images
 * that nothing holds on to, and would then show them a moment late.
 */
export function keepImages(urls: string[]): void {
	for (const url of urls) {
		if (!keptImages.has(url)) keptImages.set(url, createImage(url));
	}
}

export function loadImage(url: string): Promise<HTMLImageElement> {
	const image = createImage(url);
	return new Promise((resolve, reject) => {
		image.onload = () => resolve(image);
		image.onerror = () => reject(new Error("Could not load " + image.src));
	});
}

/** Loads each image once, and returns them by URL. */
export async function loadImages(urls: string[]): Promise<Map<string, HTMLImageElement>> {
	return new Map(await Promise.all([...new Set(urls)].map(async (url) => [url, await loadImage(url)] as const)));
}
