// Portraits with closed, smiling eyes, for headpats.
import type {TalentId} from "../data/talents.ts";
import {createCanvas, get2d} from "./canvas.ts";
import {drawFused, drawOriginal, type DrawEyes} from "./draw.ts";
import {forEachEye, turnToFace} from "./face.ts";
import {loadImage} from "./loadImages.ts";
import {getTalentById} from "./talent.ts";
import {getBodyImages, getTalentImageUrl, type TalentImage} from "./talentImages.ts";

/** Draws closed eyes in the hair color of `first`, and a blush. */
const drawHappyEyes: DrawEyes = (ctx, first, second) => {
	const eyeWidth = ctx.canvas.width * second.eyes.width;
	const ink = first.palettes.hair[0][0];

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
};

/** Like `drawFused()`, with happy eyes. */
export function drawHappyFused(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return drawFused(id1, id2, drawHappyEyes);
}

/** Draws the talent's original portrait with happy eyes. Recoloring it like a fusion would shift its colors. */
export async function drawHappyOriginal(id: TalentId): Promise<HTMLCanvasElement> {
	const {first, second} = getTalentById(id);
	const {faceCenterX, eyes, nose, mouth} = second;
	const names: TalentImage[] = ["base", ...getBodyImages(id).masks.map(({name}) => name)];
	const [canvas, base, ...masks] = await Promise.all([
		drawOriginal(id),
		...names.map((name) => loadImage(getTalentImageUrl(id, name))),
	]);
	const ctx = get2d(canvas);
	const {width, height} = canvas;

	// The base has no eyes, but no nose and mouth either. So it only covers the original beside the nose, down to
	// between the nose and the mouth.
	const noseSide = width * eyes.faceCenterXToEyeDistance * 0.6;
	const bottom = (height * (nose.y + mouth.y)) / 2;
	ctx.save();
	turnToFace(ctx, second);
	ctx.beginPath();
	ctx.rect(width * faceCenterX - noseSide, bottom, -width, -height);
	ctx.rect(width * faceCenterX + noseSide, bottom, width, -height);
	ctx.clip();
	ctx.resetTransform();
	ctx.drawImage(base, 0, 0);
	ctx.restore();

	const eyeLayer = get2d(createCanvas(width, height));
	eyeLayer.save();
	turnToFace(eyeLayer, second);
	drawHappyEyes(eyeLayer, first, second, []);
	eyeLayer.restore();
	if (!second.areEyesOnTop) {
		// The masks cover the hair, which hangs over the eyes.
		eyeLayer.globalCompositeOperation = "destination-out";
		for (const mask of masks) eyeLayer.drawImage(mask, 0, 0);
	}
	ctx.drawImage(eyeLayer.canvas, 0, 0);
	return canvas;
}
