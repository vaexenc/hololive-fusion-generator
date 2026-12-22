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
import type {MirroredUnitinuType, UnitinuType} from "./unitinu.ts";

const rectPointTypes = ["topLeft", "topRight", "bottomLeft", "bottomRight"] as const;
const unitinuAngle = degToRad(6);

interface Point {
	x: number;
	y: number;
}

type Rect = Record<(typeof rectPointTypes)[number], Point>;

interface Line {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
}

interface Intersection {
	intersectionX: number;
	intersectionY: number;
}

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

function createHorizontalFlip(canvas: HTMLCanvasElement): HTMLCanvasElement {
	const flipped = createCanvasSameSize(canvas);
	const ctx = get2d(flipped);
	ctx.translate(canvas.width, 0);
	ctx.scale(-1, 1);
	ctx.drawImage(canvas, 0, 0);
	return flipped;
}

function getDistance(x1: number, y1: number, x2: number, y2: number): number {
	return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
}

function getAngle(x1: number, y1: number, x2: number, y2: number): number {
	return Math.atan2(y2 - y1, x2 - x1);
}

function getPoint(x: number, y: number, angleRad: number, distance: number): Point {
	const newX = distance * Math.cos(angleRad) + x;
	const newY = distance * Math.sin(angleRad) + y;
	return {x: newX, y: newY};
}

function getBoundingBoxRect(rect: Rect) {
	let left = Infinity,
		right = -Infinity,
		top = Infinity,
		bottom = -Infinity;

	for (const point of rectPointTypes) {
		left = Math.min(left, rect[point].x);
		right = Math.max(right, rect[point].x);
		top = Math.min(top, rect[point].y);
		bottom = Math.max(bottom, rect[point].y);
	}

	return {
		left: left,
		right: right,
		top: top,
		bottom: bottom,
		width: right - left,
		height: bottom - top,
	};
}

function getRectAngle(rect: Rect): number {
	return getAngle(rect.topLeft.x, rect.topLeft.y, rect.topRight.x, rect.topRight.y);
}

function translateRect(rect: Rect, x: number, y?: number): void {
	for (const rectPointType of rectPointTypes) {
		if (x) rect[rectPointType].x += x;
		if (y) rect[rectPointType].y += y;
	}
}

function getRectFittingIntoHeight(rect: Rect, height: number): Rect {
	const heightRatio = height / getBoundingBoxRect(rect).height;
	const angle = getRectAngle(rect);

	const rectWidth = getDistance(rect.topLeft.x, rect.topLeft.y, rect.topRight.x, rect.topRight.y);
	const rectHeight = getDistance(rect.topLeft.x, rect.topLeft.y, rect.bottomLeft.x, rect.bottomLeft.y);

	const topLeft = {x: 0, y: 0};
	const topRight = getPoint(topLeft.x, topLeft.y, angle, rectWidth * heightRatio);
	const bottomLeft = getPoint(topLeft.x, topLeft.y, angle + Math.PI / 2, rectHeight * heightRatio);
	const bottomRight = getPoint(topRight.x, topRight.y, angle + Math.PI / 2, rectHeight * heightRatio);

	const newRect = {
		topLeft: topLeft,
		topRight: topRight,
		bottomLeft: bottomLeft,
		bottomRight: bottomRight,
	};

	translateRect(newRect, 0, -getBoundingBoxRect(newRect).top);

	return newRect;
}

function collisionLineLine(line1: Line, line2: Line): Intersection | null {
	const uA =
		((line2.x2 - line2.x1) * (line1.y1 - line2.y1) - (line2.y2 - line2.y1) * (line1.x1 - line2.x1)) /
		((line2.y2 - line2.y1) * (line1.x2 - line1.x1) - (line2.x2 - line2.x1) * (line1.y2 - line1.y1));
	const uB =
		((line1.x2 - line1.x1) * (line1.y1 - line2.y1) - (line1.y2 - line1.y1) * (line1.x1 - line2.x1)) /
		((line2.y2 - line2.y1) * (line1.x2 - line1.x1) - (line2.x2 - line2.x1) * (line1.y2 - line1.y1));

	if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {
		return {
			intersectionX: line1.x1 + uA * (line1.x2 - line1.x1),
			intersectionY: line1.y1 + uA * (line1.y2 - line1.y1),
		};
	}

	return null;
}

function collisionLineRect(line: Line, rect: Rect): Intersection[] {
	const intersections = [];

	intersections.push(
		collisionLineLine(line, {
			x1: rect.topLeft.x,
			y1: rect.topLeft.y,
			x2: rect.topRight.x,
			y2: rect.topRight.y,
		}),
	);

	intersections.push(
		collisionLineLine(line, {
			x1: rect.topRight.x,
			y1: rect.topRight.y,
			x2: rect.bottomRight.x,
			y2: rect.bottomRight.y,
		}),
	);

	intersections.push(
		collisionLineLine(line, {
			x1: rect.bottomRight.x,
			y1: rect.bottomRight.y,
			x2: rect.bottomLeft.x,
			y2: rect.bottomLeft.y,
		}),
	);

	intersections.push(
		collisionLineLine(line, {
			x1: rect.bottomLeft.x,
			y1: rect.bottomLeft.y,
			x2: rect.topLeft.x,
			y2: rect.topLeft.y,
		}),
	);

	return intersections.filter((v) => v !== null);
}

function getRotatedPoint(point: Point, origin: Point, angle: number): Point {
	return getPoint(
		origin.x,
		origin.y,
		getAngle(origin.x, origin.y, point.x, point.y) + angle,
		getDistance(origin.x, origin.y, point.x, point.y),
	);
}

function createHalfFromLeftSide(
	canvas: HTMLCanvasElement,
	chinX: number,
	chinY: number,
	cutoutAngle: number,
	topPadding: number,
): HTMLCanvasElement {
	const cutoutWidth = canvas.width / 2;
	const cutoutHeight = canvas.height;

	const topLeft = {x: 0, y: 0};
	const topRight = getPoint(topLeft.x, topLeft.y, cutoutAngle, cutoutWidth);
	const bottomLeft = getPoint(topLeft.x, topLeft.y, cutoutAngle + Math.PI / 2, cutoutHeight);
	const bottomRight = getPoint(topRight.x, topRight.y, cutoutAngle + Math.PI / 2, cutoutHeight);

	const rectCutout = getRectFittingIntoHeight(
		{
			topLeft: topLeft,
			topRight: topRight,
			bottomLeft: bottomLeft,
			bottomRight: bottomRight,
		},
		canvas.height,
	);

	translateRect(rectCutout, -1000000);

	const intersections = collisionLineRect({x1: chinX, y1: chinY, x2: -1000000, y2: chinY}, rectCutout);
	let horizontalShiftAmount = Infinity;
	for (const intersection of intersections) {
		horizontalShiftAmount = Math.min(
			horizontalShiftAmount,
			getDistance(chinX, chinY, intersection.intersectionX, intersection.intersectionY),
		);
	}

	translateRect(rectCutout, horizontalShiftAmount);

	const canvasPaddedSize = getDistance(0, 0, canvas.width, canvas.height);
	const canvasPaddedRotated = document.createElement("canvas");
	canvasPaddedRotated.width = canvasPaddedSize;
	canvasPaddedRotated.height = canvasPaddedSize;
	const canvasPaddedRotatedCtx = get2d(canvasPaddedRotated);
	canvasPaddedRotatedCtx.translate(canvasPaddedSize / 2, canvasPaddedSize / 2);
	canvasPaddedRotatedCtx.rotate(-cutoutAngle);
	canvasPaddedRotatedCtx.translate(-canvas.width / 2, -canvas.height / 2);
	canvasPaddedRotatedCtx.drawImage(canvas, 0, 0);

	translateRect(rectCutout, (canvasPaddedSize - canvas.width) / 2, (canvasPaddedSize - canvas.height) / 2);

	const canvasFinal = document.createElement("canvas");
	canvasFinal.width = cutoutWidth;
	canvasFinal.height = cutoutHeight;
	const canvasFinalCtx = get2d(canvasFinal);
	const rectTopLeftFinal = getRotatedPoint(
		{x: rectCutout.topLeft.x, y: rectCutout.topLeft.y},
		{
			x: canvasPaddedRotated.width / 2,
			y: canvasPaddedRotated.height / 2,
		},
		-cutoutAngle,
	);

	canvasFinalCtx.drawImage(
		canvasPaddedRotated,
		rectTopLeftFinal.x,
		rectTopLeftFinal.y - topPadding,
		getDistance(rectCutout.topLeft.x, rectCutout.topLeft.y, rectCutout.topRight.x, rectCutout.topRight.y),
		getDistance(rectCutout.topLeft.x, rectCutout.topLeft.y, rectCutout.bottomLeft.x, rectCutout.bottomLeft.y),
		0,
		0,
		canvasFinal.width,
		canvasFinal.height,
	);

	return canvasFinal;
}

function createHalfFromRightSide(
	canvas: HTMLCanvasElement,
	chinX: number,
	chinY: number,
	cutoutAngle: number,
	topPadding: number,
): HTMLCanvasElement {
	return createHalfFromLeftSide(createHorizontalFlip(canvas), canvas.width - chinX, chinY, cutoutAngle, topPadding);
}

function createCanvasMirrorToRight(canvas: HTMLCanvasElement): HTMLCanvasElement {
	const newCanvas = document.createElement("canvas");
	newCanvas.width = canvas.width * 2;
	newCanvas.height = canvas.height;
	const ctx = get2d(newCanvas);
	ctx.drawImage(canvas, 0, 0);
	ctx.translate(newCanvas.width, 0);
	ctx.scale(-1, 1);
	ctx.drawImage(canvas, 0, 0);
	return newCanvas;
}

function createUnitinu(
	canvas: HTMLCanvasElement,
	unitinuType: MirroredUnitinuType,
	drawSecond: DrawSecond,
): HTMLCanvasElement {
	const chinX = canvas.width * drawSecond.faceCenterX;
	const chinY = canvas.height * drawSecond.unitinu.faceChinY;
	let topPadding = 0;
	let cutoutAngle;
	if (unitinuType.angled === "up") {
		cutoutAngle = drawSecond.unitinu.upAngle ? -degToRad(drawSecond.unitinu.upAngle) : -unitinuAngle;
	} else if (unitinuType.angled === "down") {
		cutoutAngle = unitinuAngle;
		topPadding = canvas.height * (drawSecond.unitinu.downPadding || 0);
	} else {
		cutoutAngle = 0;
	}

	const {x: chinXRotated, y: chinYRotated} = getRotatedPoint(
		{x: chinX, y: chinY},
		{x: 0, y: 0},
		degToRad(drawSecond.rotation || 0),
	);

	const createHalfFunction = unitinuType.side === "left" ? createHalfFromLeftSide : createHalfFromRightSide;

	const half = createHalfFunction(canvas, chinXRotated, chinYRotated, cutoutAngle, topPadding);
	// A curl rooted on the left can leave a disconnected tip on the right.
	const trim = drawSecond.unitinu.rightTrimTop;
	if (trim && unitinuType.side === "right" && unitinuType.angled !== "down") {
		get2d(half).clearRect(0, 0, half.width, half.height * trim);
	}
	return createCanvasMirrorToRight(half);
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
			const {levels, highlightLimit} = masks[i];
			const ramp = createRamp(levels, palettes[i % palettes.length], highlightLimit);
			const layer = scratch.getImageData(0, 0, width, height).data;
			applyMask(output.data, source || layer, layer, ramp);
		}
	}
	ctx.putImageData(output, 0, 0);
}

async function drawResult(id1: string, id2: string): Promise<HTMLCanvasElement> {
	const canvas = document.createElement("canvas");

	if (id1 === id2) {
		return drawOriginalTalent(canvas, id1);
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

	if (imageManifest.eyes && !talent2Draw.areEyesOnTop) {
		drawEyes(ctx, imageManifest, talent1Draw, talent2Draw);
	}

	unsetRotation(ctx, rotation);

	drawTonalLayers(ctx, imageManifest, talent1Draw, talent2Draw);

	if (imageManifest.eyes && talent2Draw.areEyesOnTop) {
		drawEyes(ctx, imageManifest, talent1Draw, talent2Draw);
	}
	return canvas;
}

const maxCachedFusions = 4;
/**
 * Recent unmirrored fusions by pair, oldest first. Mirror changes, swapping back and stepping back
 * reuse them, and a pair that is still being drawn is drawn only once.
 */
const fusions = new Map<string, Promise<HTMLCanvasElement>>();

export function getFusion(id1: string, id2: string): Promise<HTMLCanvasElement> {
	const key = id1 + " " + id2;
	let fusion = fusions.get(key);
	if (fusion) {
		fusions.delete(key);
	} else {
		const drawing = drawResult(id1, id2);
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

/** The fusion or, in mirror mode, its mirrored version, which can have another size. */
function getPortrait(fusion: HTMLCanvasElement, id2: string, unitinuType: UnitinuType): HTMLCanvasElement {
	return unitinuType.side === "none" ? fusion : createUnitinu(fusion, unitinuType, getTalentById(id2).second);
}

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
	unitinuType: UnitinuType,
	size = canvasDOM.width,
): Promise<boolean> {
	const drawId = ++currentDrawId;
	const fusion = await getFusion(id1, id2);
	if (currentDrawId !== drawId) return false;
	paintPortrait(canvasDOM, getPortrait(fusion, id2, unitinuType), size);
	return true;
}

/** The fusion as a full-size PNG, however small the page shows it. */
export async function createFusionPng(id1: string, id2: string, unitinuType: UnitinuType): Promise<Blob> {
	const canvas = document.createElement("canvas");
	paintPortrait(canvas, getPortrait(await getFusion(id1, id2), id2, unitinuType), portraitSize);
	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The canvas gave no image"))));
	});
}
