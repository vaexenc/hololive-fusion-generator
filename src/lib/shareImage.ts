// The picture for sharing. It looks like the page: the fusion, its name and the two talents it's made of, on the current
// background. The website's address is in the bottom right corner.
import {createCanvas, get2d, toPng} from "./canvas.ts";
import {getFusion} from "./fusions.ts";
import {loadImage} from "./loadImages.ts";
import {getFullNameStringById, getFusionStringByIds} from "./name.ts";
import {createPortrait, portraitSize} from "./portrait.ts";
import type {TalentPair} from "./selection.ts";
import {getTalentImageUrl} from "./talentImages.ts";

const website = "hololive-fusion-generator.toomuchofheaven.com";

const margin = 40;
const imageWidth = portraitSize + 2 * margin;
const portraitRadius = 18;

const talent = {size: 200, radius: 12, fontSize: 24, nameMaxWidth: 250};
const talentBottom = margin + talent.size;
const talentNameY = talentBottom + 24;

/** The space above the fusion, with a talent on each side of the fusion's name, which has a line for each part. */
const header = {
	height: talentBottom + 70,
	nameY: margin + talent.size / 2,
	fontSize: 84,
	maxWidth: imageWidth - 2 * (talentBottom + 20),
};
const websiteFontSize = 16;

/** Black shadows on top of each other, each with its blur in em and its opacity. */
type Shadows = [blur: number, opacity: number][];

/** The same as `text-shadow-box` in index.css. */
const pageShadows: Shadows = [
	[0.3, 0.6],
	[0.2, 0.4],
];
/** Stronger, as small text gets lost on light backgrounds. */
const smallTextShadows: Shadows = [
	[0.5, 0.7],
	[0.3, 0.7],
	[0.15, 0.5],
];

const getFont = (size: number) => `bold ${size}px Lato, sans-serif`;

/** Covers the canvas with the background, centered and with the same filter as in Background.tsx. */
function drawBackground(ctx: CanvasRenderingContext2D, background: HTMLImageElement): void {
	const {width, height} = ctx.canvas;
	const scale = Math.max(width / background.width, height / background.height);
	const w = background.width * scale;
	const h = background.height * scale;
	ctx.save();
	// Safari ignores this, which is hard to notice.
	ctx.filter = "contrast(110%) brightness(95%)";
	ctx.drawImage(background, (width - w) / 2, (height - h) / 2, w, h);
	ctx.restore();
}

interface Box {
	x: number;
	y: number;
	size: number;
	radius: number;
}

/** Draws a portrait as a box with round corners. */
function drawBox(ctx: CanvasRenderingContext2D, portrait: HTMLCanvasElement, {x, y, size, radius}: Box): void {
	ctx.save();
	ctx.beginPath();
	ctx.roundRect(x, y, size, size, radius);
	ctx.clip();
	ctx.drawImage(portrait, x, y);
	ctx.restore();
}

interface TextPlace {
	/** The text's center. */
	x: number;
	y: number;
	fontSize: number;
	maxWidth: number;
	shadows: Shadows;
}

/** Writes white lines of text, smaller if one would be too wide. */
function drawText(
	ctx: CanvasRenderingContext2D,
	lines: string[],
	{x, y, fontSize, maxWidth, shadows}: TextPlace,
): void {
	ctx.save();
	ctx.font = getFont(fontSize);
	const width = Math.max(...lines.map((line) => ctx.measureText(line).width));
	const size = width > maxWidth ? (fontSize * maxWidth) / width : fontSize;
	const lineHeight = size * 1.05;
	ctx.font = getFont(size);
	ctx.fillStyle = "white";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	// The last round has no shadow, and covers the shadows that fell on other lines.
	for (const [blur, opacity] of [...shadows, [0, 0]]) {
		ctx.shadowBlur = blur * size;
		ctx.shadowColor = `rgba(0, 0, 0, ${opacity})`;
		for (const [i, line] of lines.entries()) ctx.fillText(line, x, y + (i - (lines.length - 1) / 2) * lineHeight);
	}
	ctx.restore();
}

/** Writes the website's address, a little transparent, into the bottom margin, up to the fusion's right edge. */
function drawWebsite(ctx: CanvasRenderingContext2D): void {
	const {width, height} = ctx.canvas;
	const x = width - margin;
	const y = height - margin / 2;
	ctx.save();
	ctx.font = getFont(websiteFontSize);
	ctx.letterSpacing = `${0.15 * websiteFontSize}px`;
	ctx.textAlign = "right";
	ctx.textBaseline = "middle";

	// Only the shadows land on the canvas here. They would be weaker if they came from the transparent text.
	ctx.save();
	ctx.shadowOffsetX = width;
	for (const [blur, opacity] of smallTextShadows) {
		ctx.shadowBlur = blur * websiteFontSize;
		ctx.shadowColor = `rgba(0, 0, 0, ${opacity})`;
		ctx.fillText(website, x - width, y);
	}
	ctx.restore();

	ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
	ctx.fillText(website, x, y);
	ctx.restore();
}

/** The fusion of two different talents in full size, with the header above, on the background. */
export async function createShareImage([id1, id2]: TalentPair, backgroundUrl: string): Promise<Blob> {
	const talentIds = [id1, id2];
	const [background, fusion, talentImages] = await Promise.all([
		loadImage(backgroundUrl),
		getFusion(id1, id2),
		Promise.all(talentIds.map((id) => loadImage(getTalentImageUrl(id, "medium")))),
		// A canvas doesn't wait for fonts. If the font can't be loaded, the text is in the fallback font.
		document.fonts.load(getFont(header.fontSize)).catch(() => {}),
	]);

	const {height, nameY, fontSize, maxWidth} = header;
	const canvas = createCanvas(imageWidth, height + portraitSize + margin);
	const ctx = get2d(canvas);
	drawBackground(ctx, background);
	drawBox(ctx, createPortrait(fusion, portraitSize), {
		x: margin,
		y: height,
		size: portraitSize,
		radius: portraitRadius,
	});

	drawWebsite(ctx);

	drawText(ctx, getFusionStringByIds(id1, id2).split(" "), {
		x: imageWidth / 2,
		y: nameY,
		fontSize,
		maxWidth,
		shadows: pageShadows,
	});
	for (const [i, image] of talentImages.entries()) {
		const {size, radius, fontSize, nameMaxWidth} = talent;
		const x = i === 0 ? margin : imageWidth - margin - size;
		drawBox(ctx, createPortrait(image, size), {x, y: margin, size, radius});
		drawText(ctx, [getFullNameStringById(talentIds[i])], {
			x: x + size / 2,
			y: talentNameY,
			fontSize,
			maxWidth: nameMaxWidth,
			shadows: smallTextShadows,
		});
	}

	return toPng(canvas);
}
