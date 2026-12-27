// Dev only: the talent editor's window. Its header drags it, and collapses it when clicked. Its place and state are kept
// in localStorage.
import CollapseIcon from "@material-design-icons/svg/outlined/expand_less.svg?react";
import ExpandIcon from "@material-design-icons/svg/outlined/expand_more.svg?react";
import {useRef, useState, type PointerEvent, type ReactNode} from "react";
import {loadItem, saveItem} from "../lib/storage.ts";
import {clamp} from "../lib/util.ts";

interface Position {
	x: number;
	y: number;
}

interface PanelState {
	isOpen: boolean;
	/** Where the panel's top-left corner was dragged to, in px, or null for its place at the top right. */
	position: Position | null;
}

const storageKey = "talent-editor-panel";

function loadPanelState(): PanelState {
	const state: PanelState = {isOpen: true, position: null};
	try {
		const stored = JSON.parse(loadItem(storageKey) ?? "{}");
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

interface EditorPanelProps {
	title: string;
	/** Only there while the panel is open. */
	children: ReactNode;
}

export function EditorPanel({title, children}: EditorPanelProps) {
	const [{isOpen, position}, setPanel] = useState(loadPanelState);
	const panelRef = useRef<HTMLElement>(null);
	/** The pointer and panel where a press on the header started, until the pointer is let go. */
	const dragStart = useRef<{x: number; y: number; rect: DOMRect} | null>(null);
	/** Set by a drag so the click that ends it doesn't toggle the panel. */
	const wasDragged = useRef(false);

	function updatePanel(changes: Partial<PanelState>) {
		const next = {isOpen, position, ...changes};
		setPanel(next);
		saveItem(storageKey, JSON.stringify(next));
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
		updatePanel({isOpen: !isOpen});
	}

	const ToggleIcon = isOpen ? CollapseIcon : ExpandIcon;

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
					<span className="grow text-left">{title}</span>
					<ToggleIcon aria-hidden className="size-6 fill-current" />
				</button>
			</h2>
			{isOpen && children}
		</aside>
	);
}
