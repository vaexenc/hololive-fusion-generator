import {useEffect, useEffectEvent} from "react";
import {getFusion} from "../lib/fusions.ts";
import type {TalentPair} from "../lib/selection.ts";
import {applyEdits, subscribe} from "./talentEdits.ts";

/**
 * Has the app draw the talents with their edits, as these are made. One fusion is drawn at a time, and edits made
 * meanwhile share the next draw. Otherwise each draw would be replaced by the next, and nothing would show until a dragged
 * slider stops.
 */
export function useDrawnEdits(pair: TalentPair): void {
	// Always the pair on screen, also if it changes between two draws.
	const finishDraw = useEffectEvent(async () => {
		// Result waits for this same fusion, and reports it if it fails.
		await getFusion(...pair).catch(() => {});
	});

	useEffect(() => {
		let isDrawing = false;
		async function drawEdits() {
			if (isDrawing) return;
			isDrawing = true;
			while (applyEdits()) await finishDraw();
			isDrawing = false;
		}
		return subscribe(() => void drawEdits());
	}, []);
}
