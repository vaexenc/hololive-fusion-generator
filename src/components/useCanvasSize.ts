import {useEffect, useState, type RefObject} from "react";
import {portraitSize} from "../lib/portrait.ts";

/**
 * The width and height that the portrait's canvas needs, in pixels: one per screen pixel it covers, up to the portrait's
 * full size. Leaving the scaling to the browser would make thin lines jagged.
 */
export function useCanvasSize(canvasRef: RefObject<HTMLCanvasElement | null>): number {
	const [canvasSize, setCanvasSize] = useState(portraitSize);
	const [pixelRatio, setPixelRatio] = useState(window.devicePixelRatio);

	useEffect(() => {
		const canvas = canvasRef.current!;
		const measure = () => {
			setPixelRatio(window.devicePixelRatio);
			const screenPixels = Math.round(canvas.getBoundingClientRect().width * window.devicePixelRatio);
			// A hidden canvas has no width. It keeps its size, and so its picture, until it shows again.
			if (screenPixels > 0) setCanvasSize(Math.min(screenPixels, portraitSize));
		};
		const observer = new ResizeObserver(measure);
		observer.observe(canvas);
		// Zooming, or moving the window to another monitor, can change the pixel ratio alone. A media query can only tell
		// that its own ratio no longer applies, so each new ratio needs a new one.
		const query = window.matchMedia(`(resolution: ${pixelRatio}dppx)`);
		query.addEventListener("change", measure);
		return () => {
			observer.disconnect();
			query.removeEventListener("change", measure);
		};
	}, [canvasRef, pixelRatio]);

	return canvasSize;
}
