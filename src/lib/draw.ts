import type {TalentPair} from "./selection.ts";
import {
	getTalentById,
	getTalentImageUrl,
	paletteTypes,
	type DrawFirst,
	type DrawSecond,
	type PaletteType,
} from "./talent.ts";
import {applyMask, createRamp} from "./tonal.ts";

interface Size {
	width: number;
	height: number;
}

/** The layers a fusion uses, as image files or loaded images. */
type Manifest<T> = {
	baseImage: T;
	mouth?: {sub?: T; add?: T; cutout?: T};
	nose?: {sub?: T; add?: T};
	eyes?: {left?: T; right?: T};
} & Partial<Record<PaletteType, T[]>>;

type ImageManifest = Manifest<HTMLImageElement>;

function get2d(canvas: HTMLCanvasElement, settings?: CanvasRenderingContext2DSettings) {
	return canvas.getContext("2d", settings)!;
}

function createImage(url: string): HTMLImageElement {
	const image = new Image();
	image.src = url;
	return image;
}

function createImageLoadPromise(image: HTMLImageElement): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		image.onload = () => resolve(image);
		image.onerror = () => reject(new Error("Could not load " + image.src));
	});
}

/** Lists the layers of id1's features on id2's body, turning each file's URL into `layer(url)`. */
function mapFusionLayers<T>(id1: string, id2: string, layer: (url: string) => T): Manifest<T> {
	const talent1Draw = getTalentById(id1).first;
	const talent2Draw = getTalentById(id2).second;

	const manifest: Manifest<T> = {
		baseImage: layer(getTalentImageUrl(id2, talent2Draw.reuseBase ? "base" : "tonal-base")),
	};

	if (talent1Draw.mouth && talent2Draw.mouth) {
		manifest.mouth = {};
		if (talent1Draw.mouth.hasSub) {
			manifest.mouth.sub = layer(getTalentImageUrl(id1, "mouth-blend-sub"));
		}
		if (talent1Draw.mouth.hasAdd) {
			manifest.mouth.add = layer(getTalentImageUrl(id1, "mouth-blend-add"));
		}
		if (talent1Draw.mouth.hasCutout) {
			manifest.mouth.cutout = layer(getTalentImageUrl(id1, "mouth-cutout"));
		}
	}

	if (talent1Draw.nose && talent2Draw.nose) {
		manifest.nose = {};
		if (talent1Draw.nose.hasSub) {
			manifest.nose.sub = layer(getTalentImageUrl(id1, "nose-sub"));
		}
		if (talent1Draw.nose.hasAdd) {
			manifest.nose.add = layer(getTalentImageUrl(id1, "nose-add"));
		}
	}

	if (talent1Draw.eyes && talent2Draw.eyes) {
		const sides = talent2Draw.eyes.sides;
		manifest.eyes = {};
		if (!(talent1Draw.eyes.areDifferent && sides === "right")) {
			manifest.eyes.left = layer(getTalentImageUrl(id1, "eye-left"));
		}
		if (talent1Draw.eyes.areDifferent && (sides === "both" || sides === "right")) {
			manifest.eyes.right = layer(getTalentImageUrl(id1, "eye-right"));
		}
	}

	for (const paletteType of paletteTypes) {
		const masks = talent2Draw.masks[paletteType];
		if (!talent1Draw.palettes[paletteType] || !masks) continue;
		manifest[paletteType] = masks.map((mask, i) =>
			layer(getTalentImageUrl(id2, mask.file ?? paletteType + "-" + i)),
		);
	}

	return manifest;
}

async function createImageManifest(id1: string, id2: string): Promise<ImageManifest> {
	const loads: Promise<HTMLImageElement>[] = [];
	const manifest = mapFusionLayers(id1, id2, (url) => {
		const image = createImage(url);
		loads.push(createImageLoadPromise(image));
		return image;
	});
	await Promise.all(loads);
	return manifest;
}

/** Every image file the fusion of id1 onto id2 loads. */
function getFusionLayerUrls(id1: string, id2: string): string[] {
	if (id1 === id2) return [getTalentImageUrl(id1, "original")];
	const urls: string[] = [];
	mapFusionLayers(id1, id2, (url) => {
		urls.push(url);
	});
	return urls;
}

function assertImagesAreSameSize(images: (HTMLImageElement | undefined)[]): void {
	if (images.length <= 1) return;
	const {width, height} = images[0]!;
	for (const image of images) {
		if (image!.width !== width || image!.height !== height) throw new Error("images are of different sizes");
	}
}

function lerp(v0: number, v1: number, t: number): number {
	return v0 * (1 - t) + v1 * t;
}

function getAspectRatio(width: number, height: number): number {
	return width / height;
}

function degToRad(angle: number): number {
	return (angle * Math.PI) / 180;
}

function proportionalScaleWidth(widthNew: number, widthOld: number, heightOld: number): Size {
	const factor = widthNew / widthOld;
	return {
		width: widthNew,
		height: heightOld * factor,
	};
}

function proportionalScaleHeight(heightNew: number, widthOld: number, heightOld: number): Size {
	const factor = heightNew / heightOld;
	return {
		width: widthOld * factor,
		height: heightNew,
	};
}

function isAspectRatioGreaterThanOther(width1: number, height1: number, width2: number, height2: number): boolean {
	return getAspectRatio(width1, height1) > getAspectRatio(width2, height2);
}

function resizeToContain(widthTarget: number, heightTarget: number, width: number, height: number): Size {
	if (isAspectRatioGreaterThanOther(width, height, widthTarget, heightTarget))
		return proportionalScaleWidth(widthTarget, width, height);
	return proportionalScaleHeight(heightTarget, width, height);
}

function getAlignPos(lengthTarget: number, length: number, t: number): number {
	return lerp(0, lengthTarget - length, t);
}

function drawBg(canvas: HTMLCanvasElement): void {
	const ctx = get2d(canvas);
	ctx.save();
	ctx.fillStyle = "white";
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	ctx.restore();
}

function createCanvasSameSize(canvas: HTMLCanvasElement): HTMLCanvasElement {
	const newCanvas = document.createElement("canvas");
	newCanvas.width = canvas.width;
	newCanvas.height = canvas.height;
	return newCanvas;
}

async function drawOriginalTalent(canvas: HTMLCanvasElement, id: string): Promise<HTMLCanvasElement> {
	const originalImage = createImage(getTalentImageUrl(id, "original"));
	await createImageLoadPromise(originalImage);
	canvas.width = originalImage.width;
	canvas.height = originalImage.height;
	get2d(canvas).drawImage(originalImage, 0, 0);
	return canvas;
}

function setRotation(ctx: CanvasRenderingContext2D, angle: number | undefined): void {
	if (!angle) return;
	ctx.save();
	ctx.rotate(degToRad(angle));
}

function unsetRotation(ctx: CanvasRenderingContext2D, angle: number | undefined): void {
	if (!angle) return;
	ctx.restore();
}

function drawEyes(
	ctx: CanvasRenderingContext2D,
	imageManifest: ImageManifest,
	talent1Draw: DrawFirst,
	talent2Draw: DrawSecond,
): void {
	const eyes = imageManifest.eyes!;
	assertImagesAreSameSize(Object.values(eyes));
	const baseImage = imageManifest.baseImage;
	const faceCenterX = baseImage.width * talent2Draw.faceCenterX;
	const eyeImage = (eyes.left || eyes.right)!;
	const eyeWidth = eyeImage.width * (talent1Draw.eyes.xRight - talent1Draw.eyes.xLeft);
	const eyeWidthFace = baseImage.width * talent2Draw.eyes.width;
	const eyeWidthFaceToEyeWidthRatio = eyeWidthFace / eyeWidth;
	const faceCenterXToEyeDistance = baseImage.width * talent2Draw.eyes.faceCenterXToEyeDistance;
	const eyeSize = proportionalScaleWidth(
		eyeWidthFaceToEyeWidthRatio * eyeImage.width,
		eyeImage.width,
		eyeImage.height,
	);
	const eyeY = baseImage.height * talent2Draw.eyes.y - eyeSize.height * talent1Draw.eyes.y;
	const sides = talent2Draw.eyes.sides;

	if (sides === "both" || sides === "left") {
		const eyeX = faceCenterX - faceCenterXToEyeDistance - eyeSize.width * talent1Draw.eyes.xRight;
		ctx.drawImage(eyeImage, eyeX, eyeY, eyeSize.width, eyeSize.height);
	}

	if (sides === "both" || sides === "right") {
		const eyeImage = (eyes.right || eyes.left)!;
		const eyeX = baseImage.width - faceCenterX - faceCenterXToEyeDistance - eyeSize.width * talent1Draw.eyes.xRight;
		ctx.save();
		ctx.translate(baseImage.width, 0);
		ctx.scale(-1, 1);
		ctx.drawImage(eyeImage, eyeX, eyeY, eyeSize.width, eyeSize.height);
		ctx.restore();
	}
}

/** Draws closed, smiling eyes and a blush in place of the eyes, for headpats. */
function drawHappyEyes(ctx: CanvasRenderingContext2D, talent1Draw: DrawFirst, talent2Draw: DrawSecond): void {
	const {width, height} = ctx.canvas;
	const {faceCenterXToEyeDistance, sides, width: eyeWidthFace, y} = talent2Draw.eyes;
	const eyeWidth = width * eyeWidthFace;
	const ink = talent1Draw.palettes.hair?.[0][0] ?? "#201423";

	for (const side of ["left", "right"] as const) {
		if (sides !== "both" && sides !== side) continue;
		ctx.save();
		// From here on, the eye is 1 wide, with its middle at 0 and its outer corner at -0.5.
		ctx.translate(width * talent2Draw.faceCenterX, height * y);
		if (side === "right") ctx.scale(-1, 1);
		ctx.translate(-width * faceCenterXToEyeDistance - eyeWidth / 2, 0);
		ctx.scale(eyeWidth, eyeWidth);

		ctx.save();
		ctx.translate(-0.1, 0.62);
		ctx.scale(1, 0.5);
		const blush = ctx.createRadialGradient(0, 0, 0, 0, 0, 0.6);
		blush.addColorStop(0, "rgb(255 90 120 / 0.45)");
		blush.addColorStop(1, "rgb(255 90 120 / 0)");
		ctx.fillStyle = blush;
		ctx.fillRect(-0.6, -0.6, 1.2, 1.2);
		ctx.restore();

		// The lid is an arch, thickest at its top. Two lashes stick out of its outer end.
		ctx.fillStyle = ink;
		ctx.beginPath();
		ctx.moveTo(-0.52, 0.26);
		ctx.bezierCurveTo(-0.34, -0.24, 0.26, -0.26, 0.48, 0.2);
		ctx.bezierCurveTo(0.24, -0.1, -0.24, -0.08, -0.52, 0.26);
		ctx.fill();
		ctx.beginPath();
		ctx.moveTo(-0.45, 0.13);
		ctx.quadraticCurveTo(-0.56, 0.12, -0.64, 0.05);
		ctx.quadraticCurveTo(-0.54, 0.05, -0.4, 0.03);
		ctx.moveTo(-0.38, 0.03);
		ctx.quadraticCurveTo(-0.48, -0.01, -0.53, -0.1);
		ctx.quadraticCurveTo(-0.44, -0.06, -0.3, -0.05);
		ctx.fill();
		ctx.restore();
	}
}

function drawTonalLayers(
	ctx: CanvasRenderingContext2D,
	manifest: ImageManifest,
	talent1Draw: DrawFirst,
	talent2Draw: DrawSecond,
): void {
	const {width, height} = ctx.canvas;
	const output = ctx.getImageData(0, 0, width, height);
	const scratch = get2d(createCanvasSameSize(ctx.canvas), {willReadFrequently: true});
	scratch.globalCompositeOperation = "copy";
	let source;
	if (!talent2Draw.maskShading) {
		scratch.drawImage(manifest.baseImage, 0, 0);
		source = scratch.getImageData(0, 0, width, height).data;
	}
	for (const type of paletteTypes) {
		const images = manifest[type];
		if (!images) continue;
		const palettes = talent1Draw.palettes[type]!;
		const masks = talent2Draw.masks[type]!;
		for (const [i, image] of images.entries()) {
			scratch.drawImage(image, 0, 0);
			const {levels, highlightLimit, palette = palettes[i % palettes.length]} = masks[i];
			const ramp = createRamp(levels, palette, highlightLimit);
			const layer = scratch.getImageData(0, 0, width, height).data;
			applyMask(output.data, source || layer, layer, ramp);
		}
	}
	ctx.putImageData(output, 0, 0);
}

/** Draws the talent's original portrait with happy eyes. Recoloring it like a fusion would shift its colors. */
async function drawHappyOriginal(canvas: HTMLCanvasElement, id: string): Promise<HTMLCanvasElement> {
	const {first, second} = getTalentById(id);
	const {faceCenterX, rotation, eyes, nose, mouth} = second;
	const maskLayers = paletteTypes.flatMap((type) =>
		(second.masks[type] ?? []).map((mask, i) => mask.file ?? type + "-" + i),
	);
	const load = (layer: string) => createImageLoadPromise(createImage(getTalentImageUrl(id, layer)));
	const [base, ...masks] = await Promise.all(["base", ...maskLayers].map(load));
	await drawOriginalTalent(canvas, id);
	const ctx = get2d(canvas);
	const {width, height} = canvas;

	// The base has no eyes, but no nose and mouth either. So it only covers the original beside the nose, down to
	// between the nose and the mouth.
	const noseSide = width * eyes.faceCenterXToEyeDistance * 0.6;
	const bottom = (height * (nose.y + mouth.y)) / 2;
	ctx.save();
	setRotation(ctx, rotation);
	ctx.beginPath();
	ctx.rect(width * faceCenterX - noseSide, bottom, -width, -height);
	ctx.rect(width * faceCenterX + noseSide, bottom, width, -height);
	unsetRotation(ctx, rotation);
	ctx.clip();
	ctx.drawImage(base, 0, 0);
	ctx.restore();

	const eyeLayer = get2d(createCanvasSameSize(canvas));
	setRotation(eyeLayer, rotation);
	drawHappyEyes(eyeLayer, first, second);
	unsetRotation(eyeLayer, rotation);
	if (!second.areEyesOnTop) {
		// The masks cover the hair, which hangs over the eyes.
		eyeLayer.globalCompositeOperation = "destination-out";
		for (const mask of masks) eyeLayer.drawImage(mask, 0, 0);
	}
	ctx.drawImage(eyeLayer.canvas, 0, 0);
	return canvas;
}

async function drawResult(id1: string, id2: string, isHappy: boolean): Promise<HTMLCanvasElement> {
	const canvas = document.createElement("canvas");

	if (id1 === id2) {
		return isHappy ? drawHappyOriginal(canvas, id1) : drawOriginalTalent(canvas, id1);
	}

	const ctx = get2d(canvas);
	const imageManifest = await createImageManifest(id1, id2);
	const talent1Draw = getTalentById(id1).first;
	const talent2Draw = getTalentById(id2).second;
	const baseImage = imageManifest.baseImage;
	const paletteImages: HTMLImageElement[] = [];

	for (const paletteType of paletteTypes) {
		const images = imageManifest[paletteType];
		if (images) paletteImages.push(...images);
	}

	assertImagesAreSameSize(paletteImages.concat([baseImage]));

	canvas.width = baseImage.width;
	canvas.height = baseImage.height;

	ctx.drawImage(baseImage, 0, 0);
	ctx.imageSmoothingQuality = "high";
	if (talent2Draw.reuseBase) {
		const gray = get2d(createCanvasSameSize(canvas));
		gray.drawImage(baseImage, 0, 0);
		gray.globalCompositeOperation = "saturation";
		gray.fillRect(0, 0, canvas.width, canvas.height);
		const masks = get2d(createCanvasSameSize(canvas));
		for (const image of paletteImages) masks.drawImage(image, 0, 0);
		gray.globalCompositeOperation = "destination-in";
		gray.drawImage(masks.canvas, 0, 0);
		ctx.drawImage(gray.canvas, 0, 0);
	}

	const faceCenterX = baseImage.width * talent2Draw.faceCenterX;
	const rotation = talent2Draw.rotation;

	setRotation(ctx, rotation);

	if (imageManifest.mouth) {
		const mouth = imageManifest.mouth;
		assertImagesAreSameSize(Object.values(mouth));
		const mouthImage = (mouth.sub || mouth.add || mouth.cutout)!;
		const mouthWidth = mouthImage.width * talent1Draw.mouth.width;
		const mouthWidthFace = baseImage.width * talent2Draw.mouth.width;
		const mouthYFace = baseImage.height * talent2Draw.mouth.y;
		const mouthWidthFaceToMouthWidthRatio = mouthWidthFace / mouthWidth;
		const mouthSize = proportionalScaleWidth(
			mouthWidthFaceToMouthWidthRatio * mouthImage.width,
			mouthImage.width,
			mouthImage.height,
		);
		const mouthX = faceCenterX - mouthSize.width * talent1Draw.mouth.x;
		const mouthY = mouthYFace - mouthSize.height * talent1Draw.mouth.y;

		if (mouth.sub) {
			ctx.save();
			ctx.globalCompositeOperation = "difference";
			ctx.drawImage(mouth.sub, mouthX, mouthY, mouthSize.width, mouthSize.height);
			ctx.restore();
		}

		if (mouth.add) {
			ctx.save();
			ctx.globalCompositeOperation = "lighter";
			ctx.drawImage(mouth.add, mouthX, mouthY, mouthSize.width, mouthSize.height);
			ctx.restore();
		}

		if (mouth.cutout) {
			ctx.drawImage(mouth.cutout, mouthX, mouthY, mouthSize.width, mouthSize.height);
		}

		if (imageManifest.nose) {
			const nose = imageManifest.nose;
			assertImagesAreSameSize(Object.values(nose));
			const noseImage = (nose.sub || nose.add)!;
			const noseYFace = baseImage.height * talent2Draw.nose.y;
			const noseSize = proportionalScaleWidth(
				mouthWidthFaceToMouthWidthRatio * noseImage.width,
				noseImage.width,
				noseImage.height,
			);
			const noseX = faceCenterX - noseSize.width * talent1Draw.nose.x;
			const noseY = noseYFace - noseSize.height * talent1Draw.nose.y;

			if (nose.add) {
				ctx.save();
				ctx.globalCompositeOperation = "lighter";
				ctx.drawImage(nose.add, noseX, noseY, noseSize.width, noseSize.height);
				ctx.restore();
			}

			if (nose.sub) {
				ctx.save();
				ctx.globalCompositeOperation = "difference";
				ctx.drawImage(nose.sub, noseX, noseY, noseSize.width, noseSize.height);
				ctx.restore();
			}
		}
	}

	const drawEyeLayer = () => {
		if (isHappy) drawHappyEyes(ctx, talent1Draw, talent2Draw);
		else if (imageManifest.eyes) drawEyes(ctx, imageManifest, talent1Draw, talent2Draw);
	};

	if (!talent2Draw.areEyesOnTop) drawEyeLayer();

	unsetRotation(ctx, rotation);

	drawTonalLayers(ctx, imageManifest, talent1Draw, talent2Draw);

	if (talent2Draw.areEyesOnTop) drawEyeLayer();
	return canvas;
}

const maxCachedFusions = 4;
/**
 * Recent fusions by pair, oldest first. Size changes, swapping back and stepping back reuse them,
 * and a pair that is still being drawn is drawn only once.
 */
const fusions = new Map<string, Promise<HTMLCanvasElement>>();

/** The fusion of id1's features onto id2's body. A happy one has its eyes closed, for headpats. */
export function getFusion(id1: string, id2: string, isHappy = false): Promise<HTMLCanvasElement> {
	const key = id1 + " " + id2 + (isHappy ? " happy" : "");
	let fusion = fusions.get(key);
	if (fusion) {
		fusions.delete(key);
	} else {
		const drawing = drawResult(id1, id2, isHappy);
		// Forget a failed draw, so the pair can be tried again.
		drawing.catch(() => {
			if (fusions.get(key) === drawing) fusions.delete(key);
		});
		fusion = drawing;
	}
	fusions.set(key, fusion);
	if (fusions.size > maxCachedFusions) fusions.delete(fusions.keys().next().value!);
	return fusion;
}

/** Drops the kept fusions with this talent, so they are drawn again with its current values. */
export function forgetFusions(id: string): void {
	for (const key of [...fusions.keys()]) {
		if (key.split(" ").includes(id)) fusions.delete(key);
	}
}

const prefetchedUrls = new Set<string>();

/** Downloads the layers of fusions that are likely next, so they draw sooner. */
export function prefetchFusions(pairs: readonly TalentPair[]): void {
	for (const [id1, id2] of pairs) {
		for (const url of getFusionLayerUrls(id1, id2)) {
			if (prefetchedUrls.has(url)) continue;
			prefetchedUrls.add(url);
			createImage(url).fetchPriority = "low";
		}
	}
}

/** The width and height of a full-size portrait. */
export const portraitSize = 1000;

/**
 * Shrinks a picture in steps that end at twice the target size or less, for the caller to do the last one.
 * Browsers that ignore imageSmoothingQuality (Firefox) skip pixels when they shrink a picture further at
 * once. All steps after the first are exact halves, which keeps small sizes sharp.
 */
function shrinkInSteps(picture: HTMLCanvasElement, targetWidth: number, targetHeight: number): HTMLCanvasElement {
	let scale = 1;
	while (targetWidth * scale * 2 < picture.width) scale *= 2;
	for (; scale > 1; scale /= 2) {
		const step = document.createElement("canvas");
		step.width = Math.round(targetWidth * scale);
		step.height = Math.round(targetHeight * scale);
		const ctx = get2d(step);
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(picture, 0, 0, step.width, step.height);
		picture = step;
	}
	return picture;
}

/** Resizes the canvas to a square and fits the portrait into it, on white. */
function paintPortrait(canvas: HTMLCanvasElement, portrait: HTMLCanvasElement, size: number): void {
	canvas.width = size;
	canvas.height = size;
	drawBg(canvas);
	const ctx = get2d(canvas);
	ctx.imageSmoothingQuality = "high";
	const {width: w, height: h} = resizeToContain(size, size, portrait.width, portrait.height);
	ctx.drawImage(shrinkInSteps(portrait, w, h), getAlignPos(size, w, 0.5), getAlignPos(size, h, 1), w, h);
}

let currentDrawId = 0;

/**
 * Draws the fusion of id1's features onto id2's body into canvasDOM, and resolves to whether it
 * did: a call that a newer one overtakes while loading gives up without drawing. The canvas becomes
 * `size` pixels wide and high just before the draw, as resizing clears it.
 */
export async function drawFusion(
	canvasDOM: HTMLCanvasElement,
	id1: string,
	id2: string,
	size = canvasDOM.width,
): Promise<boolean> {
	const drawId = ++currentDrawId;
	const fusion = await getFusion(id1, id2);
	if (currentDrawId !== drawId) return false;
	paintPortrait(canvasDOM, fusion, size);
	return true;
}

/** The fusion as `drawFusion` draws it, on a new canvas. */
export async function createPortrait(
	id1: string,
	id2: string,
	size: number,
	isHappy = false,
): Promise<HTMLCanvasElement> {
	const canvas = document.createElement("canvas");
	paintPortrait(canvas, await getFusion(id1, id2, isHappy), size);
	return canvas;
}

/** The fusion as a full-size PNG, however small the page shows it. */
export async function createFusionPng(id1: string, id2: string): Promise<Blob> {
	const canvas = await createPortrait(id1, id2, portraitSize);
	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The canvas gave no image"))));
	});
}
