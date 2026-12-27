// Dev only: the talent editor, shown with `?edit`. It edits the positions of the talents on screen, redraws as values
// change, and copies the changes as text for talents.ts.
import CloseIcon from "@material-design-icons/svg/outlined/close.svg?react";
import UndoIcon from "@material-design-icons/svg/outlined/undo.svg?react";
import {useState, useSyncExternalStore} from "react";
import type {TalentId} from "../data/talents.ts";
import type {TalentPair} from "../lib/selection.ts";
import {EditorPanel} from "./EditorPanel.tsx";
import {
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
import {useDrawnEdits} from "./useDrawnEdits.ts";

interface TalentEditorProps {
	pair: TalentPair;
}

const buttonClasses =
	"cursor-pointer rounded bg-neutral-800 px-2 py-1 text-white disabled:cursor-default disabled:opacity-40";

export default function TalentEditor({pair}: TalentEditorProps) {
	const edits = useSyncExternalStore(subscribe, getEdits);
	const [isCopied, setIsCopied] = useState(false);
	const [fallbackText, setFallbackText] = useState("");
	const [id1, id2] = pair;
	const changeCount = countEdits(edits);
	// The same talent twice draws the original portrait, which no field changes.
	const isOriginal = id1 === id2;

	useDrawnEdits(pair);

	function resetAll() {
		if (window.confirm(`Drop all ${changeCount} changes?`)) resetEdits();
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

	return (
		<EditorPanel title="Talent editor">
			<div className="flex gap-2 px-2">
				<button type="button" disabled={!changeCount} onClick={copy} className={buttonClasses}>
					{isCopied ? "Copied" : `Copy ${changeCount} ${changeCount === 1 ? "change" : "changes"}`}
				</button>
				<button type="button" disabled={!changeCount} onClick={resetAll} className={buttonClasses}>
					Reset all
				</button>
			</div>
			{fallbackText && (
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
			<div className="overflow-y-auto px-2 pb-2">
				{isOriginal ? (
					<p className="mb-1 text-neutral-500">
						The same talent twice shows the original, which has no positions to edit.
					</p>
				) : (
					<>
						<FieldGroup title={`Features: ${id1} (first)`} id={id1} fields={firstFields} edits={edits} />
						<FieldGroup title={`Body: ${id2} (second)`} id={id2} fields={secondFields} edits={edits} />
					</>
				)}
			</div>
		</EditorPanel>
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
