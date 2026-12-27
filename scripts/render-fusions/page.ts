// The part of main.ts that runs in the browser.
import type {TalentId} from "../../src/data/talents.ts";
import {drawFused} from "../../src/lib/draw.ts";
import {turnUpright} from "../../src/lib/face.ts";
import {getFusion} from "../../src/lib/fusions.ts";
import {createPortrait, portraitSize} from "../../src/lib/portrait.ts";
import {getTalentById, getTalentIdsAll, isTalentId} from "../../src/lib/talent.ts";
import {approvedIds, chins} from "../faces.ts";
import type {PageScript} from "./types.ts";

/** Canvases by file name. */
type Pictures = Record<string, HTMLCanvasElement>;

const donors: TalentId[] = ["botan", "towa", "haato", "kiara", "aqua", "gura"];
const gap = 6;

function createCanvas(width: number, height: number) {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d")!;
	ctx.imageSmoothingQuality = "high";
	return {canvas, ctx};
}

function drawLabel(ctx: CanvasRenderingContext2D, label: string): void {
	ctx.font = "13px sans-serif";
	ctx.fillStyle = "white";
	ctx.fillRect(0, 0, ctx.measureText(label).width + 8, 17);
	ctx.fillStyle = "black";
	ctx.fillText(label, 4, 13);
}

/** What the app shows for a pair, at full size. */
async function renderPortrait(id1: TalentId, id2: TalentId): Promise<HTMLCanvasElement> {
	return createPortrait(await getFusion(id1, id2), portraitSize);
}

/** Cuts out the face of the talent who lends the body, upright and always with the same height from eyes to chin. */
function cutFace(
	portrait: HTMLCanvasElement,
	bodyId: TalentId,
	label: string,
	width = 300,
	height = 260,
): HTMLCanvasElement {
	const {second} = getTalentById(bodyId);
	const {faceCenterX, eyes} = second;
	const faceHeight = (chins[bodyId] - eyes.y) * portrait.height;
	const scale = height / (faceHeight * 2);
	const {canvas, ctx} = createCanvas(width, height);
	ctx.fillStyle = "white";
	ctx.fillRect(0, 0, width, height);
	ctx.translate(width / 2, height / 2);
	ctx.scale(scale, scale);
	ctx.translate(-faceCenterX * portrait.width, -eyes.y * portrait.height - faceHeight * 0.42);
	turnUpright(ctx, second);
	ctx.drawImage(portrait, 0, 0);
	ctx.resetTransform();
	drawLabel(ctx, label);
	return canvas;
}

function shrink(portrait: HTMLCanvasElement, size: number, label: string): HTMLCanvasElement {
	const {canvas, ctx} = createCanvas(size, size);
	ctx.drawImage(portrait, 0, 0, size, size);
	drawLabel(ctx, label);
	return canvas;
}

function createSheet(tiles: HTMLCanvasElement[], columns: number): HTMLCanvasElement {
	const width = tiles[0].width + gap;
	const height = tiles[0].height + gap;
	const {canvas, ctx} = createCanvas(columns * width, Math.ceil(tiles.length / columns) * height);
	ctx.fillStyle = "gray";
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	for (const [i, tile] of tiles.entries()) {
		ctx.drawImage(tile, (i % columns) * width, Math.floor(i / columns) * height);
	}
	return canvas;
}

/** Every talent but this one, the approved ones first. */
function getOthers(id: TalentId): TalentId[] {
	return [...new Set([...approvedIds, ...getTalentIdsAll()])].filter((other) => other !== id);
}

const sheets: Record<string, (id: TalentId) => Promise<Pictures>> = {
	async donors(id) {
		const rendered: Pictures = {};
		const tiles = [shrink(await renderPortrait(id, id), 620, `${id} (original)`)];
		for (const donor of donors.filter((donor) => donor !== id)) {
			const portrait = await renderPortrait(donor, id);
			rendered[`${donor}_${id}`] = portrait;
			tiles.push(shrink(portrait, 620, donor));
		}
		return {...rendered, [`donors_${id}`]: createSheet(tiles, 3)};
	},

	async "faces-on"(id) {
		const tiles = [cutFace(await renderPortrait(id, id), id, `${id} (original)`)];
		for (const other of getOthers(id)) tiles.push(cutFace(await renderPortrait(other, id), id, other));
		return {[`faces-on_${id}`]: createSheet(tiles, 6)};
	},

	async "faces-of"(id) {
		const tiles = [cutFace(await renderPortrait(id, id), id, `${id} (original)`)];
		for (const other of getOthers(id)) {
			tiles.push(cutFace(await renderPortrait(id, other), other, `on ${other}`));
		}
		return {[`faces-of_${id}`]: createSheet(tiles, 6)};
	},

	async self(id) {
		const original = await renderPortrait(id, id);
		// getFusion would give the original here too, as the app shows that for the same talent twice.
		const own = createPortrait(await drawFused(id, id), portraitSize);
		const tiles = [
			cutFace(original, id, "original", 900, 780),
			cutFace(own, id, "own features and colors on the clean portrait", 900, 780),
		];
		return {[`self_${id}`]: createSheet(tiles, 2)};
	},
};

async function renderApproved(): Promise<Pictures> {
	const tiles: HTMLCanvasElement[] = [];
	for (const id of approvedIds) tiles.push(cutFace(await renderPortrait(id, id), id, id));
	return {approved: createSheet(tiles, 5)};
}

async function renderPair(id1: TalentId, id2: TalentId, part?: string): Promise<Pictures> {
	const portrait = await renderPortrait(id1, id2);
	if (!part) return {[`${id1}_${id2}`]: portrait};
	const [x, y, width, height, zoom = 4] = part.split(",").map(Number);
	const {canvas, ctx} = createCanvas(width * zoom, height * zoom);
	ctx.imageSmoothingEnabled = false;
	ctx.drawImage(portrait, x, y, width, height, 0, 0, canvas.width, canvas.height);
	return {[`${id1}_${id2}_${part.replaceAll(",", "-")}`]: canvas};
}

async function render(picture: string): Promise<Pictures> {
	if (picture === "approved") return renderApproved();
	const [names, part] = picture.split("@");
	const [first, id] = names.split(":");
	if (isTalentId(id)) {
		if (Object.hasOwn(sheets, first)) return sheets[first](id);
		if (isTalentId(first)) return renderPair(first, id, part);
	}
	throw new Error(`Unknown talent or picture in "${picture}"`);
}

export default {render} satisfies PageScript;
