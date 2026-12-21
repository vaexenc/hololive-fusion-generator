import RandomIcon from "@material-design-icons/svg/outlined/casino.svg?react";
import PrevIcon from "@material-design-icons/svg/outlined/chevron_left.svg?react";
import NextIcon from "@material-design-icons/svg/outlined/chevron_right.svg?react";
import CloseIcon from "@material-design-icons/svg/outlined/close.svg?react";
import {useEffect, useRef} from "react";
import {cycleBackground, getRandomDifferentBackgroundIndex} from "../lib/background.ts";
import {calculateTalentVariationsEnabled, getTalentCountEnabled} from "../lib/talent.ts";

/** "hidden" until first opened; "out" plays the closing animation and stays hidden. */
export type InfoState = "hidden" | "in" | "out";

interface InfoPanelProps {
	state: InfoState;
	onClose: () => void;
	backgroundIndex: number;
	onBackgroundChange: (backgroundIndex: number) => void;
}

const stateClasses: Record<InfoState, string> = {
	hidden: "select-none",
	in: "animate-info-in",
	out: "animate-info-out select-none",
};

const backgroundButtonClasses =
	"inline-flex h-10 cursor-pointer items-center gap-1 rounded-full bg-white text-sm font-bold shadow-sm ring-1 ring-black/10 transition hover:bg-neutral-100 active:scale-95 active:bg-neutral-200";
const backgroundIconClasses = "size-5 fill-current";
const linkClasses = "font-bold text-[rgb(30%,30%,30%)] underline hover:text-[rgb(121,121,121)]";
const listClasses = "info-list list-disc space-y-1.5 pl-5 wide:pl-7";
const nestedListClasses = "mt-1.5 list-disc space-y-1.5 pl-4 wide:pl-6";

export function InfoPanel({state, onClose, backgroundIndex, onBackgroundChange}: InfoPanelProps) {
	const panelRef = useRef<HTMLElement>(null);

	// Escape or a click anywhere outside closes the panel.
	useEffect(() => {
		if (state !== "in") return;

		// Selecting text by dragging past the panel's edge ends in a click outside it.
		let pressedInside = false;

		function onPointerDown(event: PointerEvent) {
			pressedInside = panelRef.current!.contains(event.target as Node);
		}

		function onClick() {
			if (!pressedInside) onClose();
		}

		function onKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") onClose();
		}

		window.addEventListener("pointerdown", onPointerDown);
		window.addEventListener("click", onClick);
		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.removeEventListener("pointerdown", onPointerDown);
			window.removeEventListener("click", onClick);
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [state, onClose]);

	return (
		<section
			ref={panelRef}
			onClick={(event) => event.stopPropagation()}
			className={`invisible fixed top-1/2 left-1/2 z-900 w-[80vw] rounded-[10px] bg-[whitesmoke] p-2.5 pt-9 text-[rgb(10%,10%,10%)] opacity-0 shadow-[0_0_7vmin_rgba(0,0,0,0.9)] [transform:translate(-50%,-50%)_scale(1)] wide:max-w-[60ch] ${stateClasses[state]}`}
		>
			<div
				aria-hidden
				className="absolute inset-0 rounded-[10px] bg-[url(/images/mogu.webp)] bg-size-[60%] bg-position-[101%_101%] bg-no-repeat opacity-45 wide:bg-size-[50%] wide:bg-position-[105%_105%]"
			/>
			<button
				type="button"
				aria-label="Close"
				onClick={onClose}
				className="absolute top-1 right-1 size-8 cursor-pointer text-[#222222]"
			>
				<CloseIcon aria-hidden className="size-full fill-current" />
			</button>
			<div className="relative max-h-[60vh] w-full overflow-auto pb-4 wide:px-4">
				<h2 className="text-2xl font-bold">Background Switcher</h2>
				<div className="mt-2 flex flex-wrap gap-2">
					<button
						type="button"
						onClick={() => onBackgroundChange(cycleBackground(backgroundIndex, -1))}
						className={`${backgroundButtonClasses} pr-3 pl-2`}
					>
						<PrevIcon aria-hidden className={backgroundIconClasses} />
						Prev
					</button>
					<button
						type="button"
						onClick={() => onBackgroundChange(cycleBackground(backgroundIndex, 1))}
						className={`${backgroundButtonClasses} pr-2 pl-3`}
					>
						Next
						<NextIcon aria-hidden className={backgroundIconClasses} />
					</button>
					<button
						type="button"
						onClick={() => onBackgroundChange(getRandomDifferentBackgroundIndex(backgroundIndex))}
						className={`${backgroundButtonClasses} pr-3 pl-2.5`}
					>
						<RandomIcon aria-hidden className={backgroundIconClasses} />
						Random
					</button>
				</div>
				<h2 className="mt-5 text-2xl font-bold">Info</h2>
				<ul className={listClasses}>
					<li>
						Current development progress:{" "}
						<span className="whitespace-nowrap">{getTalentCountEnabled()} / 50+ talents</span>
					</li>
					<li>Possible combinations (without mirroring): {calculateTalentVariationsEnabled()}</li>
				</ul>
				<h2 className="mt-5 text-2xl font-bold">Credits</h2>
				<ul className={listClasses}>
					<li>
						Made by vaexenc (
						<a className={linkClasses} href="https://github.com/vaexenc/hololive-fusion-generator">
							Repository
						</a>
						,{" "}
						<a className={linkClasses} href="https://twitter.com/vaexenc">
							Twitter
						</a>
						)
					</li>
					<li>
						smol ame graphics by{" "}
						<a className={linkClasses} href="https://twitter.com/walfieee">
							Walfie
						</a>
					</li>
					<li>
						Okayu sprite from{" "}
						<a className={linkClasses} href="https://www.youtube.com/watch?v=j6P_m6adkgc" lang="ja">
							もぐもぐYUMMY！
						</a>
					</li>
					<li>
						Background graphics:
						<ul className={nestedListClasses}>
							<li>
								<a className={linkClasses} href="https://www.youtube.com/watch?v=DlZYG2NVaqo">
									Hololive Alternative 30 sec teaser video
								</a>
							</li>
							<li>
								<a className={linkClasses} href="https://www.youtube.com/watch?v=3RxlzJWWzdY">
									Hololive Alternative full teaser video
								</a>
							</li>
							<li>
								<a className={linkClasses} href="https://alt.hololive.tv/en">
									Hololive Alternative website
								</a>
							</li>
						</ul>
					</li>
					<li>
						<a className={linkClasses} href="https://en.hololive.tv">
							Hololive
						</a>{" "}
						/{" "}
						<a className={linkClasses} href="https://cover-corp.com/">
							Cover Corporation
						</a>
					</li>
					<li>
						Inspired by{" "}
						<a className={linkClasses} href="https://pokemon.alexonsager.net/">
							Pokemon Fusion
						</a>
					</li>
				</ul>
				<br />
				<p>This is an independent fan project and is not affiliated with Hololive.</p>
			</div>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 -scale-x-100 animate-info-ame rounded-[10px] bg-[url(/images/loading-indicator.webp)] bg-size-[20%] bg-position-[100%_98%] bg-no-repeat wide:bg-size-[12%] wide:[animation-duration:50s]"
			/>
		</section>
	);
}
