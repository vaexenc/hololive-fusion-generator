import type {TalentId} from "../data/talents.ts";
import type {TalentPair} from "./selection.ts";
import {
	getTalentById,
	getTalentImageUrl,
	paletteTypes,
	type DrawSecond,
	type Mask,
	type Palette,
	type PaletteType,
} from "./talent.ts";
import {applyMask, createRamp} from "./tonal.ts";

type Side = "left" | "right";

/** An image of a feature, and how it blends into the face. */
interface FeatureLayer {
	url: string;
	blend: GlobalCompositeOperation;
}

/** The images that a fusion draws. The layers of a feature are in drawing order, as their blending doesn't commute. */
interface FusionPlan {
	base: string;
	mouth: FeatureLayer[];
	nose: FeatureLayer[];
	/** One for each side of the face that shows an eye. */
	eyes: {side: Side; url: string}[];
	masks: {url: string; mask: Mask; palette: Palette}[];
}

function get2d(canvas: HTMLCanvasElement, settings?: CanvasRenderingContext2DSettings) {
	return canvas.getContext("2d", settings)!;
}

function createCanvas(width: number, height: number): HTMLCanvasElement {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return canvas;
}

function createImage(url: string): HTMLImageElement {
	const image = new Image();
	image.src = url;
	return image;
}

function loadImage(url: string): Promise<HTMLImageElement> {
	const image = createImage(url);
	return new Promise((resolve, reject) => {
		image.onload = () => resolve(image);
		image.onerror = () => reject(new Error("Could not load " + image.src));
	});
}

/** Loads each image once, and returns them by URL. */
async function loadImages(urls: string[]): Promise<Map<string, HTMLImageElement>> {
	return new Map(await Promise.all([...new Set(urls)].map(async (url) => [url, await loadImage(url)] as const)));
}

function assertImagesAreSameSize(images: HTMLImageElement[]): void {
	for (const {width, height} of images) {
		if (width !== images[0].width || height !== images[0].height) throw new Error("images are of different sizes");
	}
}

function degToRad(angle: number): number {
	return (angle * Math.PI) / 180;
}

function getEyeSides({eyes: {sides}}: DrawSecond): Side[] {
	return sides === "both" ? ["left", "right"] : [sides];
}

/** The recolor masks of a talent's body, in drawing order. */
function getMasks(id: TalentId): {type: PaletteType; i: number; mask: Mask; url: string}[] {
	const {masks} = getTalentById(id).second;
	return paletteTypes.flatMap((type) =>
		(masks[type] ?? []).map((mask, i) => ({type, i, mask, url: getTalentImageUrl(id, `${type}-${i}`)})),
	);
}

/** Plans the fusion of id1's features onto id2's body. */
function planFusion(id1: TalentId, id2: TalentId): FusionPlan {
	const {first} = getTalentById(id1);
	const {second} = getTalentById(id2);
	const plan: FusionPlan = {
		base: getTalentImageUrl(id2, second.reuseBase ? "base" : "tonal-base"),
		mouth: [],
		nose: [],
		eyes: [],
		masks: [],
	};

	if (first.mouth.hasSub) plan.mouth.push({url: getTalentImageUrl(id1, "mouth-blend-sub"), blend: "difference"});
	if (first.mouth.hasAdd) plan.mouth.push({url: getTalentImageUrl(id1, "mouth-blend-add"), blend: "lighter"});
	if (first.mouth.hasCutout) plan.mouth.push({url: getTalentImageUrl(id1, "mouth-cutout"), blend: "source-over"});

	if (first.nose.hasAdd) plan.nose.push({url: getTalentImageUrl(id1, "nose-add"), blend: "lighter"});
	plan.nose.push({url: getTalentImageUrl(id1, "nose-sub"), blend: "difference"});

	for (const side of getEyeSides(second)) {
		const file = first.eyes.areDifferent && side === "right" ? "eye-right" : "eye-left";
		plan.eyes.push({side, url: getTalentImageUrl(id1, file)});
	}

	for (const {type, i, mask, url} of getMasks(id2)) {
		const palettes = first.palettes[type];
		plan.masks.push({url, mask, palette: mask.palette ?? palettes[i % palettes.length]});
	}

	return plan;
}

function getPlanUrls({base, mouth, nose, eyes, masks}: FusionPlan): string[] {
	return [base, ...[...mouth, ...nose, ...eyes, ...masks].map(({url}) => url)];
}

/** Draws a feature's layers at `scale`, with the point `anchor`, in fractions of the images, at `at`. */
function drawFeature(
	ctx: CanvasRenderingContext2D,
	layers: {image: HTMLImageElement; blend: GlobalCompositeOperation}[],
	scale: number,
	anchor: {x: number; y: number},
	at: {x: number; y: number},
): void {
	ctx.save();
	for (const {image, blend} of layers) {
		const width = image.width * scale;
		const height = image.height * scale;
		ctx.globalCompositeOperation = blend;
		ctx.drawImage(image, at.x - width * anchor.x, at.y - height * anchor.y, width, height);
	}
	ctx.restore();
}

/**
 * Calls `draw` for each side of the face that shows an eye. The origin is then the eye's inner corner, and the right
 * side is mirrored, so that `draw` always draws a left eye.
 */
function forEachEye(ctx: CanvasRenderingContext2D, second: DrawSecond, draw: (side: Side) => void): void {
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

/** Draws closed, smiling eyes in id1's hair color and a blush in place of the eyes, for headpats. */
function drawHappyEyes(ctx: CanvasRenderingContext2D, id1: TalentId, second: DrawSecond): void {
	const eyeWidth = ctx.canvas.width * second.eyes.width;
	const ink = getTalentById(id1).first.palettes.hair[0][0];

	forEachEye(ctx, second, () => {
		// From here on, the eye is 1 wide, with its middle at 0 and its outer corner at -0.5.
		ctx.translate(-eyeWidth / 2, 0);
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
	});
}

function drawTonalLayers(
	ctx: CanvasRenderingContext2D,
	base: HTMLImageElement,
	masks: {image: HTMLImageElement; mask: Mask; palette: Palette}[],
	maskShading: boolean | undefined,
): void {
	const {width, height} = ctx.canvas;
	const output = ctx.getImageData(0, 0, width, height);
	const scratch = get2d(createCanvas(width, height), {willReadFrequently: true});
	scratch.globalCompositeOperation = "copy";
	let source;
	if (!maskShading) {
		scratch.drawImage(base, 0, 0);
		source = scratch.getImageData(0, 0, width, height).data;
	}
	for (const {image, mask, palette} of masks) {
		scratch.drawImage(image, 0, 0);
		const layer = scratch.getImageData(0, 0, width, height).data;
		applyMask(output.data, source || layer, layer, createRamp(mask.levels, palette, mask.highlightLimit));
	}
	ctx.putImageData(output, 0, 0);
}

async function drawOriginalTalent(id: TalentId): Promise<HTMLCanvasElement> {
	const original = await loadImage(getTalentImageUrl(id, "original"));
	const canvas = createCanvas(original.width, original.height);
	get2d(canvas).drawImage(original, 0, 0);
	return canvas;
}

/** Draws the talent's original portrait with happy eyes. Recoloring it like a fusion would shift its colors. */
async function drawHappyOriginal(id: TalentId): Promise<HTMLCanvasElement> {
	const {second} = getTalentById(id);
	const {faceCenterX, rotation = 0, eyes, nose, mouth} = second;
	const urls = [getTalentImageUrl(id, "base"), ...getMasks(id).map(({url}) => url)];
	const [canvas, base, ...masks] = await Promise.all([drawOriginalTalent(id), ...urls.map(loadImage)]);
	const ctx = get2d(canvas);
	const {width, height} = canvas;

	// The base has no eyes, but no nose and mouth either. So it only covers the original beside the nose, down to
	// between the nose and the mouth.
	const noseSide = width * eyes.faceCenterXToEyeDistance * 0.6;
	const bottom = (height * (nose.y + mouth.y)) / 2;
	ctx.save();
	ctx.rotate(degToRad(rotation));
	ctx.beginPath();
	ctx.rect(width * faceCenterX - noseSide, bottom, -width, -height);
	ctx.rect(width * faceCenterX + noseSide, bottom, width, -height);
	ctx.clip();
	ctx.resetTransform();
	ctx.drawImage(base, 0, 0);
	ctx.restore();

	const eyeLayer = get2d(createCanvas(width, height));
	eyeLayer.save();
	eyeLayer.rotate(degToRad(rotation));
	drawHappyEyes(eyeLayer, id, second);
	eyeLayer.restore();
	if (!second.areEyesOnTop) {
		// The masks cover the hair, which hangs over the eyes.
		eyeLayer.globalCompositeOperation = "destination-out";
		for (const mask of masks) eyeLayer.drawImage(mask, 0, 0);
	}
	ctx.drawImage(eyeLayer.canvas, 0, 0);
	return canvas;
}

/** Draws id1's features and colors onto id2's body, also if both are the same talent. */
export async function drawFused(id1: TalentId, id2: TalentId, isHappy = false): Promise<HTMLCanvasElement> {
	const {first} = getTalentById(id1);
	const {second} = getTalentById(id2);
	const plan = planFusion(id1, id2);
	const images = await loadImages(getPlanUrls(plan));
	const withImage = <T extends {url: string}>(layer: T) => ({...layer, image: images.get(layer.url)!});
	const base = images.get(plan.base)!;
	const mouth = plan.mouth.map(withImage);
	const nose = plan.nose.map(withImage);
	const eyes = plan.eyes.map(withImage);
	const masks = plan.masks.map(withImage);
	assertImagesAreSameSize([base, ...masks.map(({image}) => image)]);
	for (const feature of [mouth, nose, eyes]) assertImagesAreSameSize(feature.map(({image}) => image));

	const {width, height} = base;
	const canvas = createCanvas(width, height);
	const ctx = get2d(canvas);
	ctx.drawImage(base, 0, 0);
	ctx.imageSmoothingQuality = "high";
	if (second.reuseBase) {
		const gray = get2d(createCanvas(width, height));
		gray.drawImage(base, 0, 0);
		gray.globalCompositeOperation = "saturation";
		gray.fillRect(0, 0, width, height);
		const maskUnion = get2d(createCanvas(width, height));
		for (const {image} of masks) maskUnion.drawImage(image, 0, 0);
		gray.globalCompositeOperation = "destination-in";
		gray.drawImage(maskUnion.canvas, 0, 0);
		ctx.drawImage(gray.canvas, 0, 0);
	}

	const drawEyes = () => {
		if (isHappy) return drawHappyEyes(ctx, id1, second);
		const {xLeft, xRight, y} = first.eyes;
		const eyeScale = (width * second.eyes.width) / (eyes[0].image.width * (xRight - xLeft));
		forEachEye(ctx, second, (side) => {
			const {image} = eyes.find((eye) => eye.side === side)!;
			drawFeature(ctx, [{image, blend: "source-over"}], eyeScale, {x: xRight, y}, {x: 0, y: 0});
		});
	};

	ctx.save();
	ctx.rotate(degToRad(second.rotation ?? 0));
	const faceCenterX = width * second.faceCenterX;
	// The nose is scaled like the mouth.
	const mouthScale = (width * second.mouth.width) / (mouth[0].image.width * first.mouth.width);
	drawFeature(ctx, mouth, mouthScale, first.mouth, {x: faceCenterX, y: height * second.mouth.y});
	drawFeature(ctx, nose, mouthScale, first.nose, {x: faceCenterX, y: height * second.nose.y});
	if (!second.areEyesOnTop) drawEyes();
	ctx.restore();

	drawTonalLayers(ctx, base, masks, second.maskShading);

	if (second.areEyesOnTop) drawEyes();
	return canvas;
}

/** Draws what the app shows for a pair: the fusion, or the original portrait for the same talent twice. */
function drawResult(id1: TalentId, id2: TalentId, isHappy: boolean): Promise<HTMLCanvasElement> {
	if (id1 !== id2) return drawFused(id1, id2, isHappy);
	return isHappy ? drawHappyOriginal(id1) : drawOriginalTalent(id1);
}

const maxCachedFusions = 4;
/**
 * Recent fusions by pair, oldest first. Size changes, swapping back and stepping back reuse them,
 * and a pair that is still being drawn is drawn only once.
 */
const fusions = new Map<string, Promise<HTMLCanvasElement>>();

/** The fusion of id1's features onto id2's body. A happy one has its eyes closed, for headpats. */
export function getFusion(id1: TalentId, id2: TalentId, isHappy = false): Promise<HTMLCanvasElement> {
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
export function forgetFusions(id: TalentId): void {
	for (const key of [...fusions.keys()]) {
		if (key.split(" ").includes(id)) fusions.delete(key);
	}
}

const prefetchedUrls = new Set<string>();

/** Downloads the layers of fusions that are likely next, so they draw sooner. */
export function prefetchFusions(pairs: readonly TalentPair[]): void {
	for (const [id1, id2] of pairs) {
		const urls = id1 === id2 ? [getTalentImageUrl(id1, "original")] : getPlanUrls(planFusion(id1, id2));
		for (const url of urls) {
			if (prefetchedUrls.has(url)) continue;
			prefetchedUrls.add(url);
			createImage(url).fetchPriority = "low";
		}
	}
}

/** The width and height of a full-size portrait. */
export const portraitSize = 1000;

/**
 * Shrinks a square picture in steps that end at twice the target size or less, for the caller to do the last one.
 * Browsers that ignore imageSmoothingQuality (Firefox) skip pixels when they shrink a picture further at
 * once. All steps after the first are exact halves, which keeps small sizes sharp.
 */
function shrinkInSteps(picture: HTMLCanvasElement, targetSize: number): HTMLCanvasElement {
	let scale = 1;
	while (targetSize * scale * 2 < picture.width) scale *= 2;
	for (; scale > 1; scale /= 2) {
		const step = createCanvas(targetSize * scale, targetSize * scale);
		const ctx = get2d(step);
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(picture, 0, 0, step.width, step.height);
		picture = step;
	}
	return picture;
}

/** Resizes the canvas to a square and draws the portrait, which is square too, onto white. */
export function paintPortrait(canvas: HTMLCanvasElement, portrait: HTMLCanvasElement, size: number): void {
	canvas.width = size;
	canvas.height = size;
	const ctx = get2d(canvas);
	ctx.fillStyle = "white";
	ctx.fillRect(0, 0, size, size);
	ctx.imageSmoothingQuality = "high";
	ctx.drawImage(shrinkInSteps(portrait, size), 0, 0, size, size);
}

let currentDrawId = 0;

/**
 * Draws the fusion of id1's features onto id2's body into canvasDOM, and resolves to whether it
 * did: a call that a newer one overtakes while loading gives up without drawing. The canvas becomes
 * `size` pixels wide and high just before the draw, as resizing clears it.
 */
export async function drawFusion(
	canvasDOM: HTMLCanvasElement,
	id1: TalentId,
	id2: TalentId,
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
	id1: TalentId,
	id2: TalentId,
	size: number,
	isHappy = false,
): Promise<HTMLCanvasElement> {
	const canvas = document.createElement("canvas");
	paintPortrait(canvas, await getFusion(id1, id2, isHappy), size);
	return canvas;
}

/** The fusion as a full-size PNG, however small the page shows it. */
export async function createFusionPng(id1: TalentId, id2: TalentId): Promise<Blob> {
	const canvas = await createPortrait(id1, id2, portraitSize);
	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The canvas gave no image"))));
	});
}
