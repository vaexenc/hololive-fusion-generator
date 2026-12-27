// Dev only: the talent editor panel, shown with `?edit`. It edits the positions of the talents on
// screen, redraws as values change, and copies the changes as text for talents.ts.
import CloseIcon from "@material-design-icons/svg/outlined/close.svg?react";
import CollapseIcon from "@material-design-icons/svg/outlined/expand_less.svg?react";
import ExpandIcon from "@material-design-icons/svg/outlined/expand_more.svg?react";
import UndoIcon from "@material-design-icons/svg/outlined/undo.svg?react";
import {useEffect, useRef, useState, useSyncExternalStore, type PointerEvent} from "react";
import type {TalentId} from "../data/talents.ts";
import {getFusion} from "../lib/fusions.ts";
import type {TalentPair} from "../lib/selection.ts";
import {loadItem, saveItem} from "../lib/storage.ts";
import {clamp} from "../lib/util.ts";
import {
	applyEdits,
	countEdits,
	firstFields,
	formatChanges,
	getEdit,
	getEdits,
	getResetValue,
	getValue,
	resetEdits,
	roundToStep,
	secondFields,
	setValue,
	subscribe,
	type Edits,
	type Field,
} from "./talentEdits.ts";

interface TalentEditorProps {
	pair: TalentPair;
}

let isDrawing = false;

/**
 * Has the app draw the talents with their edits. One fusion is drawn at a time, and edits made meanwhile share the next
 * draw. Otherwise each draw would be replaced by the next, and nothing would show until a dragged slider stops.
 */
async function drawEdits(pair: TalentPair): Promise<void> {
	if (isDrawing) return;
	isDrawing = true;
	while (applyEdits()) {
		// Result waits for this same fusion, and reports it if it fails.
		await getFusion(...pair).catch(() => {});
	}
	isDrawing = false;
}

interface Position {
	x: number;
	y: number;
}

interface PanelState {
	isOpen: boolean;
	/** Where the panel's top-left corner was dragged to, in px, or null for its place at the top right. */
	position: Position | null;
}

const panelStorageKey = "talent-editor-panel";

function loadPanelState(): PanelState {
	const state: PanelState = {isOpen: true, position: null};
	try {
		const stored = JSON.parse(loadItem(panelStorageKey) ?? "{}");
		if (typeof stored.isOpen === "boolean") state.isOpen = stored.isOpen;
		const {x, y} = stored.position ?? {};
		if (Number.isFinite(x) && Number.isFinite(y)) state.position = {x, y};
	} catch {
		// Unreadable state falls back to the defaults.
	}
	return state;
}

/** How far the pointer moves before pressing the header drags the panel rather than toggling it. */
const dragThreshold = 4;

const buttonClasses =
	"cursor-pointer rounded bg-neutral-800 px-2 py-1 text-white disabled:cursor-default disabled:opacity-40";

export default function TalentEditor({pair}: TalentEditorProps) {
	const edits = useSyncExternalStore(subscribe, getEdits);
	const [panel, setPanel] = useState(loadPanelState);
	const panelRef = useRef<HTMLElement>(null);
	/** The pointer and panel where a press on the header started, until the pointer is let go. */
	const dragStart = useRef<{x: number; y: number; rect: DOMRect} | null>(null);
	/** Set by a drag so the click that ends it doesn't toggle the panel. */
	const wasDragged = useRef(false);
	const [isCopied, setIsCopied] = useState(false);
	const [fallbackText, setFallbackText] = useState("");
	const [id1, id2] = pair;
	const changeCount = countEdits(edits);
	// The same talent twice draws the original portrait, which no field changes.
	const isOriginal = id1 === id2;

	useEffect(() => subscribe(() => void drawEdits(pair)), [pair]);

	function resetAll() {
		if (window.confirm(`Drop all ${changeCount} changes?`)) resetEdits();
	}

	function updatePanel(changes: Partial<PanelState>) {
		const next = {...panel, ...changes};
		setPanel(next);
		saveItem(panelStorageKey, JSON.stringify(next));
	}

	function startDrag(event: PointerEvent<HTMLButtonElement>) {
		if (event.button !== 0) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		dragStart.current = {x: event.clientX, y: event.clientY, rect: panelRef.current!.getBoundingClientRect()};
		wasDragged.current = false;
	}

	function drag(event: PointerEvent<HTMLButtonElement>) {
		const start = dragStart.current;
		if (!start) return;
		const dx = event.clientX - start.x;
		const dy = event.clientY - start.y;
		if (!wasDragged.current && Math.hypot(dx, dy) < dragThreshold) return;
		wasDragged.current = true;
		// The whole panel stays in the window, like the style below keeps it when the window shrinks.
		const {clientWidth, clientHeight} = document.documentElement;
		updatePanel({
			position: {
				x: Math.round(clamp(start.rect.left + dx, 0, clientWidth - start.rect.width)),
				y: Math.round(clamp(start.rect.top + dy, 0, clientHeight - start.rect.height)),
			},
		});
	}

	function toggle() {
		if (wasDragged.current) {
			wasDragged.current = false;
			return;
		}
		updatePanel({isOpen: !panel.isOpen});
	}

	async function copy() {
		const text = formatChanges(edits);
		try {
			await navigator.clipboard.writeText(text);
			setFallbackText("");
			setIsCopied(true);
			setTimeout(() => setIsCopied(false), 1500);
		} catch {
			// The clipboard needs a secure context: localhost is one, a LAN address isn't.
			setFallbackText(text);
		}
	}

	const {isOpen, position} = panel;

	return (
		<aside
			ref={panelRef}
			// A dragged panel is moved back into a window that has shrunk since, without losing its place.
			style={
				position
					? {
							translate: `clamp(0px, ${position.x}px, 100vw - 100%) clamp(0px, ${position.y}px, 100dvh - 100%)`,
						}
					: undefined
			}
			className={`fixed z-editor flex w-md max-w-[calc(100vw-1rem)] flex-col rounded-lg bg-white/95 text-sm text-neutral-900 shadow-lg ${position ? "top-0 left-0 max-h-[calc(100dvh-1rem)]" : "top-16 right-2 max-h-[calc(100dvh-4.5rem)]"}`}
		>
			<h2>
				<button
					type="button"
					aria-expanded={isOpen}
					title="Click to collapse or expand, drag to move"
					onPointerDown={startDrag}
					onPointerMove={drag}
					onLostPointerCapture={() => (dragStart.current = null)}
					onClick={toggle}
					className="flex w-full cursor-move touch-none items-center gap-2 p-2 font-semibold select-none"
				>
					<span className="grow text-left">Talent editor</span>
					{isOpen ? (
						<CollapseIcon aria-hidden className="size-6 fill-current" />
					) : (
						<ExpandIcon aria-hidden className="size-6 fill-current" />
					)}
				</button>
			</h2>
			{isOpen && (
				<div className="flex gap-2 px-2">
					<button type="button" disabled={!changeCount} onClick={copy} className={buttonClasses}>
						{isCopied ? "Copied" : `Copy ${changeCount} ${changeCount === 1 ? "change" : "changes"}`}
					</button>
					<button type="button" disabled={!changeCount} onClick={resetAll} className={buttonClasses}>
						Reset all
					</button>
				</div>
			)}
			{isOpen && fallbackText && (
				<div className="px-2 pt-2">
					<div className="flex items-center justify-between">
						<p>The clipboard isn't available here. Copy from this box:</p>
						<button
							type="button"
							title="Close"
							onClick={() => setFallbackText("")}
							className="size-5 cursor-pointer"
						>
							<CloseIcon aria-hidden className="size-full fill-current" />
						</button>
					</div>
					<textarea
						readOnly
						autoFocus
						rows={5}
						value={fallbackText}
						onFocus={(event) => event.target.select()}
						className="w-full rounded border border-neutral-300 p-1 font-mono text-xs"
					/>
				</div>
			)}
			{isOpen && (
				<div className="overflow-y-auto px-2 pb-2">
					{isOriginal ? (
						<p className="mb-1 text-neutral-500">
							The same talent twice shows the original, which has no positions to edit.
						</p>
					) : (
						<>
							<FieldGroup
								title={`Features: ${id1} (first)`}
								id={id1}
								fields={firstFields}
								edits={edits}
							/>
							<FieldGroup title={`Body: ${id2} (second)`} id={id2} fields={secondFields} edits={edits} />
						</>
					)}
				</div>
			)}
		</aside>
	);
}

interface FieldGroupProps {
	title: string;
	id: TalentId;
	fields: readonly Field[];
	edits: Edits;
}

function FieldGroup({title, id, fields, edits}: FieldGroupProps) {
	return (
		<section>
			<h3 className="mt-2 mb-1 font-semibold">{title}</h3>
			{fields.map((field) => (
				<FieldRow
					key={id + "." + field.path}
					id={id}
					field={field}
					value={getValue(edits, id, field)}
					isChanged={getEdit(edits, id, field) !== undefined}
					onChange={(value) => setValue(id, field, value)}
				/>
			))}
		</section>
	);
}

interface FieldRowProps {
	id: TalentId;
	field: Field;
	value: number;
	isChanged: boolean;
	onChange: (value: number) => void;
}

function FieldRow({id, field, value, isChanged, onChange}: FieldRowProps) {
	// The number box's text while it is typed in, which may not be a number yet ("0.", "-").
	const [draft, setDraft] = useState<string | null>(null);
	const resetValue = getResetValue(id, field);
	// The slider centers on the saved value and keeps that range while dragged.
	const min = Math.max(field.min ?? -Infinity, roundToStep(resetValue - field.span, field.step));
	const max = roundToStep(resetValue + field.span, field.step);
	const label = field.path.slice(field.path.indexOf(".") + 1);

	return (
		<div className="flex items-center gap-2 py-0.5">
			<span title={field.path} className={`w-36 truncate ${isChanged ? "font-semibold text-pink-700" : ""}`}>
				{label}
			</span>
			<input
				type="range"
				aria-label={field.path}
				min={min}
				max={max}
				step={field.step}
				value={value}
				onChange={(event) => onChange(roundToStep(event.target.valueAsNumber, field.step))}
				className="min-w-0 grow cursor-pointer accent-pink-700"
			/>
			<input
				type="number"
				aria-label={field.path}
				step={field.step}
				// Long saved values like 0.4938271604938272 are shortened while not typed in.
				value={draft ?? Number(value.toFixed(6))}
				title={String(value)}
				onChange={(event) => {
					setDraft(event.target.value);
					if (event.target.value !== "" && !Number.isNaN(event.target.valueAsNumber)) {
						onChange(event.target.valueAsNumber);
					}
				}}
				onBlur={() => setDraft(null)}
				className="w-24 rounded border border-neutral-300 px-1"
			/>
			<button
				type="button"
				title="Reset"
				onClick={() => onChange(resetValue)}
				className={`size-5 cursor-pointer ${isChanged ? "" : "invisible"}`}
			>
				<UndoIcon aria-hidden className="size-full fill-current" />
			</button>
		</div>
	);
}
