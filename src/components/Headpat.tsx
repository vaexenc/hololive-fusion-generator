import HeartIcon from "@material-design-icons/svg/outlined/favorite.svg?react";
import {useEffect, useRef, useState, type PointerEvent} from "react";
import type {Point} from "../lib/face.ts";
import {getFusion, getHappyFusion} from "../lib/fusions.ts";
import {drawDented, getHead, HeadpatMotion} from "../lib/headpat.ts";
import {createPortrait} from "../lib/portrait.ts";
import type {TalentPair} from "../lib/selection.ts";
import {getTalentById} from "../lib/talent.ts";
import {clamp} from "../lib/util.ts";

interface HeadpatProps {
	pair: TalentPair;
	/** The width and height of the portrait's canvas, in pixels. */
	canvasSize: number;
}

interface Heart extends Point {
	id: number;
	/** How far it drifts to the side, in multiples of its size. */
	drift: number;
}

/** The width of the hand with its arm, in multiples of the head's unit. */
const handWidth = 4.5;

const toPercent = (fraction: number) => `${fraction * 100}%`;

/** Lies over the portrait and lets the head be patted with the pointer. */
export function Headpat({pair: [id1, id2], canvasSize}: HeadpatProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const handRef = useRef<HTMLDivElement>(null);
	const cursorRef = useRef<HTMLDivElement>(null);
	const motionRef = useRef<HeadpatMotion>(undefined);
	const nextHeartId = useRef(0);
	const [isPatting, setIsPatting] = useState(false);
	const [isHeld, setIsHeld] = useState(false);
	const [hearts, setHearts] = useState<Heart[]>([]);
	const head = getHead(getTalentById(id2).second);
	const {area, tilt, unit} = head;

	function addHeart({x, y}: Point) {
		const heart = {
			id: nextHeartId.current++,
			x: x + (Math.random() - 0.5) * 2 * unit,
			y: y - (0.3 + 0.5 * Math.random()) * unit,
			drift: (Math.random() - 0.5) * 1.5,
		};
		setHearts((current) => [...current, heart]);
	}

	/** The current headpat, or a new one. */
	function start(): HeadpatMotion {
		const motion = motionRef.current ?? new HeadpatMotion(head, addHeart);
		motionRef.current = motion;
		setIsPatting(true);
		return motion;
	}

	useEffect(() => {
		const motion = motionRef.current;
		if (!isPatting || !motion) return;
		const ctx = canvasRef.current!.getContext("2d")!;
		const root = rootRef.current!;
		const hand = handRef.current!;
		let portraits: {normal: HTMLCanvasElement; happy: HTMLCanvasElement} | undefined;
		// Until these are ready, only the hand moves.
		Promise.all([getFusion(id1, id2), getHappyFusion(id1, id2)])
			.then(([normal, happy]) => {
				portraits = {normal: createPortrait(normal, canvasSize), happy: createPortrait(happy, canvasSize)};
			})
			.catch((error: unknown) => console.error("Could not render headpat", error));

		let lastTime = performance.now();
		const draw = (time: number) => {
			// After a pause, such as in a background tab, the motion goes on where it was.
			motion.step(clamp(time - lastTime, 0, 50) / 1000);
			lastTime = time;
			if (motion.isOver) {
				motionRef.current = undefined;
				setIsPatting(false);
				return;
			}
			// The hand is placed on the window, as it follows the pointer anywhere on the page.
			const {left, top, width} = root.getBoundingClientRect();
			const {x, y} = motion.hand;
			hand.style.width = `${handWidth * motion.head.unit * width}px`;
			hand.style.transform =
				`translate(${left + x * width}px, ${top + y * width}px) ` +
				`rotate(${motion.head.tilt + motion.lean}deg) scale(${1 + 0.12 * motion.lift})`;
			hand.style.opacity = String(motion.handOpacity);
			// Too far from the head, the hand is gone and the cursor is back.
			if (cursorRef.current) cursorRef.current.style.cursor = motion.handOpacity < 0.5 ? "grabbing" : "none";
			if (portraits) {
				drawDented(
					ctx,
					motion.isHappy ? portraits.happy : portraits.normal,
					motion.head,
					motion.hand,
					motion.depth,
				);
			}
			frame = requestAnimationFrame(draw);
		};
		let frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, [isPatting, id1, id2, canvasSize]);

	function getPoint(event: PointerEvent): Point {
		const {left, top, width, height} = rootRef.current!.getBoundingClientRect();
		return {x: (event.clientX - left) / width, y: (event.clientY - top) / height};
	}

	return (
		<div
			ref={rootRef}
			aria-hidden
			onContextMenu={(event) => event.preventDefault()}
			className="pointer-events-none absolute inset-0"
		>
			{isPatting && (
				<canvas
					ref={canvasRef}
					width={canvasSize}
					height={canvasSize}
					className="absolute inset-0 size-full rounded-lg"
				/>
			)}
			<div
				// The happy face takes a moment to draw, so it starts before the press.
				onPointerEnter={() => void getHappyFusion(id1, id2)}
				onPointerDown={(event) => {
					if (event.button !== 0) return;
					event.currentTarget.setPointerCapture(event.pointerId);
					setIsHeld(true);
					start().press(getPoint(event));
				}}
				onPointerMove={(event) => motionRef.current?.move(getPoint(event))}
				onLostPointerCapture={() => {
					setIsHeld(false);
					motionRef.current?.release();
				}}
				// Swiping on the head pats it instead of scrolling the page.
				className="pointer-events-auto absolute -translate-1/2 cursor-grab touch-none rounded-[50%] select-none"
				style={{
					left: toPercent(area.x),
					top: toPercent(area.y),
					width: toPercent(2 * area.radiusX),
					height: toPercent(2 * area.radiusY),
					rotate: `${tilt}deg`,
				}}
			/>
			{hearts.map(({id, x, y, drift}) => (
				<HeartIcon
					key={id}
					onAnimationEnd={() => setHearts((current) => current.filter((heart) => heart.id !== id))}
					className="absolute size-7 animate-heart fill-[#ff5c8d] drop-shadow-icon-light wide:size-9"
					style={{left: toPercent(x), top: toPercent(y), "--heart-drift": toPercent(drift)}}
				/>
			))}
			{/* While the hand is held, this sets the cursor on the whole page. The hand stands in for it near the head. */}
			{isHeld && <div ref={cursorRef} className="pointer-events-auto fixed inset-0 z-50 cursor-none" />}
			{/* Always there, so the image is loaded before the first headpat. Only a headpat makes it visible. */}
			<div ref={handRef} className="fixed top-0 left-0 z-50 origin-top-left opacity-0">
				{/* The parent's top left corner is where the pointer is: at the middle of the hand's back. */}
				<img src="/images/hand.webp" alt="" className="w-full -translate-x-[41%] -translate-y-[54%]" />
			</div>
		</div>
	);
}
