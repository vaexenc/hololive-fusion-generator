import SwapIcon from "@material-design-icons/svg/outlined/swap_horiz.svg?react";
import RandomIcon from "@material-design-icons/svg/outlined/casino.svg?react";
import MirrorIcon from "@material-design-icons/svg/outlined/flip.svg?react";
import {useEffect, useRef} from "react";
import {drawFusion} from "../lib/draw.ts";
import {getFusionStringByIds} from "../lib/name.ts";
import {talentIds, type TalentIndices} from "../lib/selection.ts";
import type {UnitinuType} from "../lib/unitinu.ts";
import {IconButton} from "./IconButton.tsx";

interface ResultProps {
	talentIndices: TalentIndices;
	unitinuType: UnitinuType;
	onSwap: () => void;
	onRandom: () => void;
	onMirror: () => void;
}

const mirrorButtonAngle = 13;

function getMirrorButtonTransform({side, angled}: UnitinuType): string | undefined {
	const rotation = {none: "", up: `rotateZ(${-mirrorButtonAngle}deg)`, down: `rotateZ(${mirrorButtonAngle}deg)`};
	const transform = [side === "right" ? "scaleX(-1)" : "", side === "none" ? "" : rotation[angled]];
	return transform.join(" ").trim() || undefined;
}

export function Result({talentIndices, unitinuType, onSwap, onRandom, onMirror}: ResultProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const id1 = talentIds[talentIndices[0]];
	const id2 = talentIds[talentIndices[1]];
	const fusionName = getFusionStringByIds(id1, id2);
	const {side} = unitinuType;

	// drawFusion drops a draw that a newer one has overtaken, so quick clicks are safe.
	useEffect(() => {
		drawFusion(canvasRef.current!, id1, id2, unitinuType).catch((error: unknown) =>
			console.error("Could not render fusion", error)
		);
	}, [id1, id2, unitinuType]);

	// In mirror mode a flipped copy of the name is clipped to the other half.
	const nameClasses = "absolute top-0 w-full [word-break:break-word]";
	const mirrorClasses = {
		none: "",
		left: "[clip-path:inset(0_50%_0_0)] pr-12 wide:pr-20",
		right: "[clip-path:inset(0_0_0_50%)] pl-12 wide:pl-20"
	}[side];

	return (
		<section className="order-3 m-1 flex basis-[70%] flex-col items-center p-1 text-white text-shadow-box tall:mt-4 tall:basis-[80%] wide:order-2 wide:mx-8 wide:my-auto wide:grow wide:basis-full wide:p-0">
			<canvas
				ref={canvasRef}
				width={1000}
				height={1000}
				className="w-full animate-canvas-loading rounded-lg bg-white bg-size-[40%] bg-center bg-no-repeat"
			/>
			<div
				className={`relative min-h-16 w-full text-center text-2xl font-semibold tracking-tight wide:mt-1 wide:min-h-24 wide:text-4xl ${side === "none" ? "" : "[word-spacing:100vw] select-none"}`}
			>
				<div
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
				<IconButton Icon={SwapIcon} title="Swap" onClick={onSwap} className="size-12" />
				<IconButton
					Icon={RandomIcon}
					title="Random"
					onClick={onRandom}
					className="size-12"
					lightShadow
				/>
				<div
					className={side === "none" ? "opacity-35 hover:opacity-45" : ""}
					style={{transform: getMirrorButtonTransform(unitinuType)}}
				>
					<IconButton Icon={MirrorIcon} title="Mirror" onClick={onMirror} className="size-12" />
				</div>
			</div>
		</section>
	);
}
