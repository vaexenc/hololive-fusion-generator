import RandomIcon from "@material-design-icons/svg/outlined/casino.svg?react";
import OpenIcon from "@material-design-icons/svg/outlined/open_in_new.svg?react";
import RetryIcon from "@material-design-icons/svg/outlined/refresh.svg?react";
import SwapIcon from "@material-design-icons/svg/outlined/swap_horiz.svg?react";
import {useEffect, useRef, useState} from "react";
import {getFusion, prefetchFusions} from "../lib/fusions.ts";
import {getFullNameStringById, getFusionStringByIds} from "../lib/name.ts";
import {createPng, paintPortrait, portraitSize} from "../lib/portrait.ts";
import {getNeighborPairs, getPairKey, type PairKey, type TalentPair} from "../lib/selection.ts";
import {Headpat} from "./Headpat.tsx";
import {IconButton} from "./IconButton.tsx";
import {useTalent} from "./useTalent.ts";

interface ResultProps {
	pair: TalentPair;
	onSwap: () => void;
	onRandom: () => void;
}

export function Result({pair, onSwap, onRandom}: ResultProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	// The pair the canvas shows. It lags behind while a new pair's images load.
	const [drawnPairKey, setDrawnPairKey] = useState<PairKey>();
	const [hasFailed, setHasFailed] = useState(false);
	// Counts the presses of "Try again".
	const [retries, setRetries] = useState(0);
	const [canvasSize, setCanvasSize] = useState(portraitSize);
	const [id1, id2] = pair;
	const talent1 = useTalent(id1);
	const talent2 = useTalent(id2);
	const isDrawn = drawnPairKey === getPairKey(id1, id2);
	const isLoading = !isDrawn && !hasFailed;
	const fusionName = getFusionStringByIds(id1, id2);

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
			// A hidden canvas has no width. It keeps its size, and so its picture, until it shows again.
			if (screenPixels > 0) setCanvasSize(Math.min(screenPixels, portraitSize));
		};
		const observer = new ResizeObserver(measure);
		observer.observe(canvas);
		return () => {
			observer.disconnect();
			pixelRatio?.removeEventListener("change", measure);
		};
	}, []);

	// A fusion that is ready only after a newer one was picked isn't shown, so quick clicks are safe. The talents are among
	// the dependencies because the fusion is drawn from their data.
	useEffect(() => {
		let isCurrent = true;
		getFusion(id1, id2)
			.then((fusion) => {
				if (!isCurrent) return;
				paintPortrait(canvasRef.current!, fusion, canvasSize);
				setDrawnPairKey(getPairKey(id1, id2));
				prefetchFusions(getNeighborPairs([id1, id2]));
			})
			.catch((error: unknown) => {
				console.error("Could not render fusion", error);
				if (isCurrent) setHasFailed(true);
			});
		return () => {
			isCurrent = false;
			setHasFailed(false);
		};
	}, [id1, id2, talent1, talent2, canvasSize, retries]);

	function openImage() {
		// Popup blockers only allow a tab that opens right on the click, so it opens before the image is ready.
		const tab = window.open("", "_blank");
		if (!tab) return;
		getFusion(id1, id2)
			.then(createPng)
			// The URL is never revoked, so that the image can still be reloaded and saved in its tab.
			.then((png) => tab.location.replace(URL.createObjectURL(png)))
			.catch((error: unknown) => {
				tab.close();
				console.error("Could not open fusion", error);
			});
	}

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
				{/* Until a new pair is drawn, the previous portrait is washed out. */}
				<div
					aria-hidden
					className={`pointer-events-none absolute inset-0 rounded-lg bg-white/60 ${isDrawn ? "opacity-0" : "opacity-100 transition-opacity"}`}
				/>
				{/* The loading indicator only follows if loading takes long enough to notice. */}
				<div
					aria-hidden
					className={`pointer-events-none absolute inset-0 bg-[url(/images/loading-indicator.webp)] bg-size-[40%] bg-center bg-no-repeat ${isLoading ? "opacity-100 transition-opacity delay-200 starting:opacity-0" : "opacity-0"}`}
				/>
				{isDrawn && <Headpat pair={pair} canvasSize={canvasSize} />}
				{!isDrawn && hasFailed && (
					<button
						type="button"
						title="The portrait couldn't be loaded"
						onClick={() => setRetries((count) => count + 1)}
						className="absolute inset-0 m-auto flex h-10 w-fit cursor-pointer items-center gap-1.5 rounded-full bg-white pr-4 pl-3 font-bold text-[rgb(10%,10%,10%)] shadow-[0_1px_4px_rgba(0,0,0,0.35)] transition-colors text-shadow-none hover:bg-neutral-100 active:bg-neutral-200"
					>
						<RetryIcon aria-hidden className="size-6 fill-current" />
						Try again
					</button>
				)}
				{/* Shows while the pointer is on the portrait. Touchscreens can't hover, so there it's always visible. */}
				<IconButton
					Icon={OpenIcon}
					title="Open full-size image in new tab"
					onClick={openImage}
					className="absolute top-2 right-1 size-9 p-1 wide:right-1.5"
					iconClassName="opacity-0 transition-opacity group-hover:opacity-100 group-has-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
				/>
			</div>
			<div className="relative min-h-16 w-full text-center text-2xl font-semibold tracking-tight wide:mt-1 wide:min-h-24 wide:text-4xl">
				{/* Screen readers announce each new name. */}
				<div aria-live="polite" aria-atomic className="absolute top-0 w-full [word-break:break-word] tall:mt-1">
					{fusionName}
				</div>
			</div>
			<div className="relative flex w-full items-center justify-center">
				<IconButton Icon={SwapIcon} title="Swap talents" onClick={onSwap} className="size-12" />
				<IconButton Icon={RandomIcon} title="Random pair" onClick={onRandom} className="size-12" lightShadow />
			</div>
		</section>
	);
}
