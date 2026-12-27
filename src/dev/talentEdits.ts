// Dev only: edits to talents' positions for the talent editor (`?edit`). They stay in localStorage until reset.
// `applyEdits()` puts edited copies in the place of the talents, which the app then draws.
import {talents, type TalentId} from "../data/talents.ts";
import {loadItem, saveItem} from "../lib/storage.ts";
import {getTalentIdsAll, replaceTalents, type Talent} from "../lib/talent.ts";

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

type FieldPath = NumberPath<Pick<Talent, "first" | "second">>;

export interface Field {
	path: FieldPath;
	step: number;
	/** How far the slider reaches to either side of the saved value. */
	span: number;
	/** The lowest value the slider offers. */
	min?: number;
	/** The value of an optional field that is left out. Every optional field needs one. */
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

/** The edited values of the talents that have any. A change replaces this object and that talent's object in it. */
export type Edits = Readonly<Partial<Record<TalentId, Readonly<Partial<Record<FieldPath, number>>>>>>;

const storageKey = "talent-edits";
/** The talents as talents.ts has them. */
const saved: Readonly<Record<TalentId, Talent>> = {...talents};
let edits: Edits = {};
/** The edits that the app's talents have. */
let appliedEdits: Edits = {};
const listeners = new Set<() => void>();

export function subscribe(listener: () => void): () => void {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

export function getEdits(): Edits {
	return edits;
}

/** The object holding the field, and the field's key in it. The path's type makes sure that both exist. */
function locate(talent: Talent, path: FieldPath): [Record<string, number | undefined>, string] {
	const keys = path.split(".");
	const last = keys.pop()!;
	const node = keys.reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], talent);
	return [node as Record<string, number | undefined>, last];
}

/** The value talents.ts has, or undefined for a left-out optional field. */
export function getSavedValue(id: TalentId, field: Field): number | undefined {
	const [node, key] = locate(saved[id], field.path);
	return node[key];
}

/** The value a change goes back to on reset. */
export function getResetValue(id: TalentId, field: Field): number {
	return getSavedValue(id, field) ?? field.default!;
}

/** The changed value of a field, or undefined if it has the saved one. */
export function getEdit(currentEdits: Edits, id: TalentId, field: Field): number | undefined {
	return currentEdits[id]?.[field.path];
}

export function getValue(currentEdits: Edits, id: TalentId, field: Field): number {
	return getEdit(currentEdits, id, field) ?? getResetValue(id, field);
}

export function countEdits(currentEdits: Edits): number {
	return Object.values(currentEdits).reduce((count, ownEdits) => count + Object.keys(ownEdits).length, 0);
}

/** `currentEdits` with this value for the field. The saved value drops the edit. */
function withValue(currentEdits: Edits, id: TalentId, field: Field, value: number): Edits {
	const ownEdits = {...currentEdits[id]};
	if (value === getResetValue(id, field)) delete ownEdits[field.path];
	else ownEdits[field.path] = value;
	const next = {...currentEdits, [id]: ownEdits};
	if (!Object.keys(ownEdits).length) delete next[id];
	return next;
}

function commit(next: Edits): void {
	edits = next;
	saveItem(storageKey, JSON.stringify(edits));
	for (const listener of listeners) listener();
}

/** Changes the field. Setting the saved value back drops the change. */
export function setValue(id: TalentId, field: Field, value: number): void {
	commit(withValue(edits, id, field, value));
}

/** Drops every change. */
export function resetEdits(): void {
	commit({});
}

/** The saved talent, or a copy with its changes if it has any. */
function createEdited(id: TalentId): Talent {
	if (!edits[id]) return saved[id];
	const talent = structuredClone(saved[id]);
	for (const field of fields) {
		const value = getEdit(edits, id, field);
		if (value === undefined) continue;
		const [node, key] = locate(talent, field.path);
		node[key] = value;
	}
	return talent;
}

/** Gives the app the talents with their edits. Returns false if it has them already. */
export function applyEdits(): boolean {
	const ids = getTalentIdsAll().filter((id) => edits[id] !== appliedEdits[id]);
	appliedEdits = edits;
	if (!ids.length) return false;
	replaceTalents(Object.fromEntries(ids.map((id) => [id, createEdited(id)])));
	return true;
}

/** Applies the changes kept in localStorage, skipping fields and talents that no longer exist. */
export function restoreEdits(): void {
	let stored: Partial<Record<string, Partial<Record<string, unknown>> | null>> | null;
	try {
		stored = JSON.parse(loadItem(storageKey) ?? "{}");
	} catch {
		return;
	}
	for (const id of getTalentIdsAll()) {
		for (const field of fields) {
			const value = stored?.[id]?.[field.path];
			if (typeof value === "number") edits = withValue(edits, id, field, value);
		}
	}
	applyEdits();
}

/** The changes as lines of "<id>.<path>: old -> new", in talents.ts order, for pasting to an AI. */
export function formatChanges(currentEdits: Edits): string {
	const lines = getTalentIdsAll().flatMap((id) =>
		fields.flatMap((field) => {
			const value = getEdit(currentEdits, id, field);
			if (value === undefined) return [];
			const from = getSavedValue(id, field) ?? `unset (default ${field.default})`;
			return [`${id}.${field.path}: ${from} -> ${value}`];
		}),
	);
	if (!lines.length) return "";
	return ["In src/data/talents.ts, change these values of `talents` (old -> new):", ...lines, ""].join("\n");
}

/** Rounds to the step's decimals, so slider values come out as 0.501 rather than 0.50100000001. */
export function roundToStep(value: number, step: number): number {
	const decimals = String(step).split(".")[1]?.length ?? 0;
	return Number((Math.round(value / step) * step).toFixed(decimals));
}
