import type {TalentId} from "../data/talents.ts";
import {createCanvas, get2d} from "./canvas.ts";
import {forEachEye, turnToFace, type Point} from "./face.ts";
import {getPlanUrls, planFusion, type FeatureLayer, type FusionPlan} from "./fusionPlan.ts";
import {loadImage, loadImages} from "./loadImages.ts";
import {getTalentById, type DrawFirst, type DrawSecond} from "./talent.ts";
import {getTalentImageUrl} from "./talentImages.ts";
import {applyMask, createRamp} from "./tonal.ts";

/** A part of a plan with its image. */
type Loaded<T> = T & {image: HTMLImageElement};

/** Draws the eyes of `first` on the face of `second`. The canvas is turned to that face. */
export type DrawEyes = (
	ctx: CanvasRenderingContext2D,
	first: DrawFirst,
	second: DrawSecond,
	eyes: Loaded<FusionPlan["eyes"][number]>[],
) => void;

function assertImagesAreSameSize(images: HTMLImageElement[]): void {
	for (const {width, height} of images) {
		if (width !== images[0].width || height !== images[0].height) throw new Error("images are of different sizes");
	}
}

/** Draws a feature's layers at `scale`, with the point `anchor`, in fractions of the images, at `at`. */
function drawFeature(
	ctx: CanvasRenderingContext2D,
	layers: Loaded<Pick<FeatureLayer, "blend">>[],
	scale: number,
	anchor: Point,
	at: Point,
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

const drawOwnEyes: DrawEyes = (ctx, first, second, eyes) => {
	const {xLeft, xRight, y} = first.eyes;
	const scale = (ctx.canvas.width * second.eyes.width) / (eyes[0].image.width * (xRight - xLeft));
	forEachEye(ctx, second, (side) => {
		const {image} = eyes.find((eye) => eye.side === side)!;
		drawFeature(ctx, [{image, blend: "source-over"}], scale, {x: xRight, y}, {x: 0, y: 0});
	});
};

function drawTonalLayers(ctx: CanvasRenderingContext2D, masks: Loaded<FusionPlan["masks"][number]>[]): void {
	const {width, height} = ctx.canvas;
	const output = ctx.getImageData(0, 0, width, height);
	const scratch = get2d(createCanvas(width, height), {willReadFrequently: true});
	scratch.globalCompositeOperation = "copy";
	for (const {image, mask, palette} of masks) {
		scratch.drawImage(image, 0, 0);
		const layer = scratch.getImageData(0, 0, width, height).data;
		applyMask(output.data, layer, createRamp(mask, palette));
	}
	ctx.putImageData(output, 0, 0);
}

export async function drawOriginal(id: TalentId): Promise<HTMLCanvasElement> {
	const original = await loadImage(getTalentImageUrl(id, "original"));
	const canvas = createCanvas(original.width, original.height);
	get2d(canvas).drawImage(original, 0, 0);
	return canvas;
}

/** Draws id1's features and colors onto id2's body, also if both are the same talent. */
export async function drawFused(
	id1: TalentId,
	id2: TalentId,
	drawEyes: DrawEyes = drawOwnEyes,
): Promise<HTMLCanvasElement> {
	const {first} = getTalentById(id1);
	const {second} = getTalentById(id2);
	const plan = planFusion(id1, id2);
	const images = await loadImages(getPlanUrls(plan));
	const withImage = <T extends {url: string}>(part: T): Loaded<T> => ({...part, image: images.get(part.url)!});
	const tonalBase = images.get(plan.tonalBase)!;
	const mouth = plan.mouth.map(withImage);
	const nose = plan.nose.map(withImage);
	const eyes = plan.eyes.map(withImage);
	const masks = plan.masks.map(withImage);
	assertImagesAreSameSize([tonalBase, ...masks.map(({image}) => image)]);
	for (const feature of [mouth, nose, eyes]) assertImagesAreSameSize(feature.map(({image}) => image));

	const {width, height} = tonalBase;
	const canvas = createCanvas(width, height);
	const ctx = get2d(canvas);
	ctx.drawImage(tonalBase, 0, 0);
	ctx.imageSmoothingQuality = "high";

	ctx.save();
	turnToFace(ctx, second);
	const faceCenterX = width * second.faceCenterX;
	// The nose is scaled like the mouth.
	const mouthScale = (width * second.mouth.width) / (mouth[0].image.width * first.mouth.width);
	drawFeature(ctx, mouth, mouthScale, first.mouth, {x: faceCenterX, y: height * second.mouth.y});
	drawFeature(ctx, nose, mouthScale, first.nose, {x: faceCenterX, y: height * second.nose.y});
	if (!second.areEyesOnTop) drawEyes(ctx, first, second, eyes);
	// This works on the pixels directly, so the rotation doesn't affect it.
	drawTonalLayers(ctx, masks);
	if (second.areEyesOnTop) drawEyes(ctx, first, second, eyes);
	ctx.restore();
	return canvas;
}
