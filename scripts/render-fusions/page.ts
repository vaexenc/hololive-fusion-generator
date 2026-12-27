// The part of main.ts that runs in the browser.
import type {TalentId} from "../../src/data/talents.ts";
import {createCanvas, get2d} from "../../src/lib/canvas.ts";
import {drawFused} from "../../src/lib/draw.ts";
import {turnUpright} from "../../src/lib/face.ts";
import {getFusion} from "../../src/lib/fusions.ts";
import {createPortrait, portraitSize} from "../../src/lib/portrait.ts";
import {getTalentById, getTalentIdsAll, isTalentId} from "../../src/lib/talent.ts";
import {approvedIds} from "../approved-talents.ts";
import type {PageScript} from "./types.ts";

/** Canvases by file name. */
type Pictures = Record<string, HTMLCanvasElement>;

const donors: TalentId[] = ["botan", "towa", "haato", "kiara", "aqua", "gura"];
const gap = 6;

/** The context of a new canvas. */
function createContext(width: number, height: number): CanvasRenderingContext2D {
	const ctx = get2d(createCanvas(width, height));
	ctx.imageSmoothingQuality = "high";
	return ctx;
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
	const {faceCenterX, chinY, eyes} = second;
	const faceHeight = (chinY - eyes.y) * portrait.height;
	const scale = height / (faceHeight * 2);
	const ctx = createContext(width, height);
	ctx.fillStyle = "white";
	ctx.fillRect(0, 0, width, height);
	ctx.translate(width / 2, height / 2);
	ctx.scale(scale, scale);
	ctx.translate(-faceCenterX * portrait.width, -eyes.y * portrait.height - faceHeight * 0.42);
	turnUpright(ctx, second);
	ctx.drawImage(portrait, 0, 0);
	ctx.resetTransform();
	drawLabel(ctx, label);
	return ctx.canvas;
}

function shrink(portrait: HTMLCanvasElement, size: number, label: string): HTMLCanvasElement {
	const ctx = createContext(size, size);
	ctx.drawImage(portrait, 0, 0, size, size);
	drawLabel(ctx, label);
	return ctx.canvas;
}

function createSheet(tiles: HTMLCanvasElement[], columns: number): HTMLCanvasElement {
	const width = tiles[0].width + gap;
	const height = tiles[0].height + gap;
	const ctx = createContext(columns * width, Math.ceil(tiles.length / columns) * height);
	ctx.fillStyle = "gray";
	ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	for (const [i, tile] of tiles.entries()) {
		ctx.drawImage(tile, (i % columns) * width, Math.floor(i / columns) * height);
	}
	return ctx.canvas;
}

type Face = [id1: TalentId, id2: TalentId, label: string];

/** A sheet with the faces of these fusions. */
async function renderFaces(faces: Face[], columns: number): Promise<HTMLCanvasElement> {
	const tiles: HTMLCanvasElement[] = [];
	for (const [id1, id2, label] of faces) tiles.push(cutFace(await renderPortrait(id1, id2), id2, label));
	return createSheet(tiles, columns);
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
		const faces = getOthers(id).map((other): Face => [other, id, other]);
		return {[`faces-on_${id}`]: await renderFaces([[id, id, `${id} (original)`], ...faces], 6)};
	},

	async "faces-of"(id) {
		const faces = getOthers(id).map((other): Face => [id, other, `on ${other}`]);
		return {[`faces-of_${id}`]: await renderFaces([[id, id, `${id} (original)`], ...faces], 6)};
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
	const faces = approvedIds.map((id): Face => [id, id, id]);
	return {approved: await renderFaces(faces, 5)};
}

async function renderPair(id1: TalentId, id2: TalentId, part?: string): Promise<Pictures> {
	const portrait = await renderPortrait(id1, id2);
	if (!part) return {[`${id1}_${id2}`]: portrait};
	const [x, y, width, height, zoom = 4] = part.split(",").map(Number);
	const ctx = createContext(width * zoom, height * zoom);
	ctx.imageSmoothingEnabled = false;
	ctx.drawImage(portrait, x, y, width, height, 0, 0, ctx.canvas.width, ctx.canvas.height);
	return {[`${id1}_${id2}_${part.replaceAll(",", "-")}`]: ctx.canvas};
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
