// Dev only: live edits to talents' positions for the talent editor (`?edit`). They change the
// talent objects in place, so drawing picks them up, and stay in localStorage until reset.
import {talents, type TalentId} from "../data/talents.ts";
import {getTalentById, getTalentIdsAll, isTalentId, type Talent} from "../lib/talent.ts";

/** "a.b.c" paths to the number fields of T, optional ones included. Arrays are skipped. */
type NumberPath<T> = {
	[K in keyof T & string]-?: NonNullable<T[K]> extends number
		? K
		: NonNullable<T[K]> extends readonly unknown[]
			? never
			: NonNullable<T[K]> extends object
				? `${K}.${NumberPath<NonNullable<T[K]>>}`
				: never;
}[keyof T & string];

export interface Field {
	path: NumberPath<Pick<Talent, "first" | "second">>;
	step: number;
	/** How far the slider reaches to either side of the saved value. */
	span: number;
	/** The lowest value the slider offers. */
	min?: number;
	/** The value of an optional field that is left out. */
	default?: number;
}

const fraction = {step: 0.001, min: 0};

/** Positions of the first talent's features in their own images. */
export const firstFields: readonly Field[] = [
	{path: "first.mouth.x", ...fraction, span: 0.1},
	{path: "first.mouth.y", ...fraction, span: 0.1},
	{path: "first.mouth.width", ...fraction, span: 0.2},
	{path: "first.nose.x", ...fraction, span: 0.1},
	{path: "first.nose.y", ...fraction, span: 0.1},
	{path: "first.eyes.xLeft", ...fraction, span: 0.1},
	{path: "first.eyes.xRight", ...fraction, span: 0.1},
	{path: "first.eyes.y", ...fraction, span: 0.1},
];

/** The second talent's face layout. */
export const secondFields: readonly Field[] = [
	{path: "second.faceCenterX", ...fraction, span: 0.05},
	{path: "second.rotation", step: 0.01, span: 5, default: 0},
	{path: "second.mouth.y", ...fraction, span: 0.05},
	{path: "second.mouth.width", ...fraction, span: 0.02},
	{path: "second.nose.y", ...fraction, span: 0.05},
	{path: "second.eyes.y", ...fraction, span: 0.05},
	{path: "second.eyes.width", ...fraction, span: 0.03},
	{path: "second.eyes.faceCenterXToEyeDistance", ...fraction, span: 0.03},
];

const fields = [...firstFields, ...secondFields];

/** Edited values by "<id>.<path>", such as "gura.second.mouth.y". Replaced on every change. */
export type Edits = Readonly<Record<string, number>>;

const storageKey = "talent-edits";
/** The talents as talents.ts has them. */
const saved: Record<TalentId, Talent> = structuredClone(talents);
let edits: Edits = {};
const listeners = new Set<() => void>();

export function subscribe(listener: () => void): () => void {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

export function getEdits(): Edits {
	return edits;
}

/** The object holding the field, and the field's key in it. */
function locate(talent: Talent, path: string): [Record<string, unknown>, string] {
	const keys = path.split(".");
	const last = keys.pop()!;
	let node = talent as unknown as Record<string, unknown>;
	for (const key of keys) node = node[key] as Record<string, unknown>;
	return [node, last];
}

/** The value talents.ts has, or undefined for a left-out optional field. */
export function getSavedValue(id: TalentId, field: Field): number | undefined {
	const [node, key] = locate(saved[id], field.path);
	return node[key] as number | undefined;
}

/** The value a change goes back to on reset. */
export function getResetValue(id: TalentId, field: Field): number {
	return getSavedValue(id, field) ?? field.default!;
}

export function getValue(currentEdits: Edits, id: TalentId, field: Field): number {
	return currentEdits[id + "." + field.path] ?? getResetValue(id, field);
}

function commit(next: Edits): void {
	edits = next;
	globalThis.localStorage?.setItem(storageKey, JSON.stringify(edits));
	for (const listener of listeners) listener();
}

/** Sets the field on the live talent. Setting the saved value back drops the change. */
export function setValue(id: TalentId, field: Field, value: number): void {
	const savedValue = getSavedValue(id, field);
	const [node, key] = locate(getTalentById(id), field.path);
	const next = {...edits};
	const editKey = id + "." + field.path;
	if (value === getResetValue(id, field)) {
		delete next[editKey];
		if (savedValue === undefined) delete node[key];
		else node[key] = savedValue;
	} else {
		next[editKey] = value;
		node[key] = value;
	}
	commit(next);
}

/** The changes, in talents.ts order. */
function listEdits(currentEdits: Edits): {id: TalentId; field: Field; value: number}[] {
	return getTalentIdsAll()
		.flatMap((id) => fields.map((field) => ({id, field, value: currentEdits[id + "." + field.path]})))
		.filter(({value}) => value !== undefined);
}

/** Drops every change and returns the ids of the talents that had any. */
export function resetEdits(): TalentId[] {
	const ids = new Set<TalentId>();
	for (const {id, field} of listEdits(edits)) {
		const savedValue = getSavedValue(id, field);
		const [node, key] = locate(getTalentById(id), field.path);
		if (savedValue === undefined) delete node[key];
		else node[key] = savedValue;
		ids.add(id);
	}
	commit({});
	return [...ids];
}

/** Applies the changes kept in localStorage, skipping fields and talents that no longer exist. */
export function restoreEdits(): void {
	let stored: unknown;
	try {
		stored = JSON.parse(globalThis.localStorage?.getItem(storageKey) ?? "{}");
	} catch {
		return;
	}
	if (typeof stored !== "object" || stored === null) return;
	for (const [editKey, value] of Object.entries(stored)) {
		const dot = editKey.indexOf(".");
		const id = editKey.slice(0, dot);
		const field = fields.find(({path}) => path === editKey.slice(dot + 1));
		if (field && isTalentId(id) && typeof value === "number") setValue(id, field, value);
	}
}

/** The changes as lines of "<id>.<path>: old -> new", in talents.ts order, for pasting to an AI. */
export function formatChanges(currentEdits: Edits): string {
	const lines = listEdits(currentEdits).map(({id, field, value}) => {
		const savedValue = getSavedValue(id, field);
		const from = savedValue === undefined ? `unset (default ${field.default})` : String(savedValue);
		return `${id}.${field.path}: ${from} -> ${value}`;
	});
	if (!lines.length) return "";
	return ["In src/data/talents.ts, change these values of `talents` (old -> new):", ...lines, ""].join("\n");
}

/** Rounds to the step's decimals, so slider values come out as 0.501 rather than 0.50100000001. */
export function roundToStep(value: number, step: number): number {
	const decimals = String(step).split(".")[1]?.length ?? 0;
	return Number((Math.round(value / step) * step).toFixed(decimals));
}
