import RandomIcon from "@material-design-icons/svg/outlined/casino.svg?react";
import MirrorIcon from "@material-design-icons/svg/outlined/flip.svg?react";
import OpenIcon from "@material-design-icons/svg/outlined/open_in_new.svg?react";
import SwapIcon from "@material-design-icons/svg/outlined/swap_horiz.svg?react";
import {useEffect, useRef, useState} from "react";
import {createFusionPng, drawFusion, portraitSize, prefetchFusions} from "../lib/draw.ts";
import {getFullNameStringById, getFusionStringByIds} from "../lib/name.ts";
import {getNeighborPairs, type TalentPair} from "../lib/selection.ts";
import type {UnitinuType} from "../lib/unitinu.ts";
import {IconButton} from "./IconButton.tsx";

interface ResultProps {
	pair: TalentPair;
	unitinuType: UnitinuType;
	onSwap: () => void;
	onRandom: () => void;
	onMirror: () => void;
	/** Changes when the talent editor needs a redraw. */
	revision: number;
}

const mirrorButtonAngle = 13;

function getMirrorButtonTransform({side, angled}: UnitinuType): string | undefined {
	const rotation = {
		none: "",
		up: `rotateZ(${-mirrorButtonAngle}deg)`,
		down: `rotateZ(${mirrorButtonAngle}deg)`,
	};
	const transform = [side === "right" ? "scaleX(-1)" : "", side === "none" ? "" : rotation[angled]];
	return transform.join(" ").trim() || undefined;
}

/** Says which mode the mirror button is in, e.g. "Mirror: left half, tilted up". */
function getMirrorButtonLabel({side, angled}: UnitinuType): string {
	if (side === "none") return "Mirror: off";
	return `Mirror: ${side} half${angled === "none" ? "" : `, tilted ${angled}`}`;
}

export function Result({pair, unitinuType, onSwap, onRandom, onMirror, revision}: ResultProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	// The pair the canvas shows. It lags behind while a new pair's images load.
	const [drawnPairKey, setDrawnPairKey] = useState("");
	const [canvasSize, setCanvasSize] = useState(portraitSize);
	const [id1, id2] = pair;
	const isLoading = drawnPairKey !== id1 + " " + id2;
	const fusionName = getFusionStringByIds(id1, id2);
	const {side} = unitinuType;

	// The canvas gets one pixel per screen pixel it covers. Leaving the scaling to the browser makes thin lines jagged.
	useEffect(() => {
		const canvas = canvasRef.current!;
		let pixelRatio: MediaQueryList | undefined;
		const measure = () => {
			// Zooming, or moving the window to another monitor, can change the pixel ratio alone.
			pixelRatio?.removeEventListener("change", measure);
			pixelRatio = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
			pixelRatio.addEventListener("change", measure);
			const screenPixels = Math.round(canvas.getBoundingClientRect().width * window.devicePixelRatio);
			setCanvasSize(Math.min(screenPixels, portraitSize));
		};
		const observer = new ResizeObserver(measure);
		observer.observe(canvas);
		return () => {
			observer.disconnect();
			pixelRatio?.removeEventListener("change", measure);
		};
	}, []);

	// drawFusion drops a draw that a newer one has overtaken, so quick clicks are safe.
	useEffect(() => {
		drawFusion(canvasRef.current!, id1, id2, unitinuType, canvasSize)
			.then((drawn) => {
				if (!drawn) return;
				setDrawnPairKey(id1 + " " + id2);
				prefetchFusions(getNeighborPairs([id1, id2]));
			})
			.catch((error: unknown) => console.error("Could not render fusion", error));
	}, [id1, id2, unitinuType, canvasSize, revision]);

	function openImage() {
		// Popup blockers only allow a tab that opens right on the click, so it opens before the image is ready.
		const tab = window.open("", "_blank");
		if (!tab) return;
		createFusionPng(id1, id2, unitinuType)
			// The URL is never revoked, so that the image can still be reloaded and saved in its tab.
			.then((png) => tab.location.replace(URL.createObjectURL(png)))
			.catch((error: unknown) => {
				tab.close();
				console.error("Could not open fusion", error);
			});
	}

	// In mirror mode a flipped copy of the name is clipped to the other half.
	const nameClasses = "absolute top-0 w-full [word-break:break-word]";
	const mirrorClasses = {
		none: "",
		left: "[clip-path:inset(0_50%_0_0)] pr-12 wide:pr-20",
		right: "[clip-path:inset(0_0_0_50%)] pl-12 wide:pl-20",
	}[side];

	return (
		<section className="order-3 m-1 flex basis-[70%] flex-col items-center p-1 text-white text-shadow-box tall:mt-4 tall:basis-[80%] wide:order-2 wide:mx-8 wide:my-auto wide:grow wide:basis-full wide:p-0">
			<h2 className="sr-only">Fusion</h2>
			<div className="group relative w-full">
				<canvas
					ref={canvasRef}
					width={portraitSize}
					height={portraitSize}
					role="img"
					aria-label={`Fusion of ${getFullNameStringById(id1)} and ${getFullNameStringById(id2)}`}
					aria-busy={isLoading}
					// The browser's own menu would open or save the image at the size the page shows it.
					onContextMenu={(event) => event.preventDefault()}
					className="block w-full rounded-lg bg-white"
				/>
				{/* While a new pair loads, the previous portrait is washed out at once. */}
				<div
					aria-hidden
					className={`pointer-events-none absolute inset-0 rounded-lg bg-white/60 ${isLoading ? "opacity-100 transition-opacity" : "opacity-0"}`}
				/>
				{/* The loading indicator only follows if loading takes long enough to notice. */}
				<div
					aria-hidden
					className={`pointer-events-none absolute inset-0 bg-[url(/images/loading-indicator.webp)] bg-size-[40%] bg-center bg-no-repeat ${isLoading ? "opacity-100 transition-opacity delay-200 starting:opacity-0" : "opacity-0"}`}
				/>
				{/* Shows while the pointer is on the portrait. Touchscreens can't hover, so there it's always visible. */}
				<IconButton
					Icon={OpenIcon}
					title="Open full-size image in new tab"
					onClick={openImage}
					className="absolute top-2 right-1 size-9 p-1 wide:right-1.5"
					iconClassName="opacity-0 transition-opacity group-hover:opacity-100 group-has-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
				/>
			</div>
			<div
				className={`relative min-h-16 w-full text-center text-2xl font-semibold tracking-tight wide:mt-1 wide:min-h-24 wide:text-4xl ${side === "none" ? "" : "[word-spacing:100vw] select-none"}`}
			>
				{/* Screen readers announce each new name. */}
				<div
					aria-live="polite"
					aria-atomic
					className={`${nameClasses} ${mirrorClasses} tall:mt-1 ${side === "right" ? "-scale-x-100" : ""}`}
				>
					{fusionName}
				</div>
				{side !== "none" && (
					<div
						aria-hidden
						className={`${nameClasses} ${mirrorClasses} ${side === "left" ? "-scale-x-100" : ""}`}
					>
						{fusionName}
					</div>
				)}
			</div>
			<div className="relative flex w-full items-center justify-center">
				<IconButton Icon={SwapIcon} title="Swap talents" onClick={onSwap} className="size-12" />
				<IconButton Icon={RandomIcon} title="Random pair" onClick={onRandom} className="size-12" lightShadow />
				<div style={{transform: getMirrorButtonTransform(unitinuType)}}>
					<IconButton
						Icon={MirrorIcon}
						title={getMirrorButtonLabel(unitinuType)}
						onClick={onMirror}
						className="group size-12"
						iconClassName={side === "none" ? "opacity-35 group-hover:opacity-45" : ""}
					/>
				</div>
			</div>
		</section>
	);
}
