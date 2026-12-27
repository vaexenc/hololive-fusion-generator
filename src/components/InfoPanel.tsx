import RandomIcon from "@material-design-icons/svg/outlined/casino.svg?react";
import PrevIcon from "@material-design-icons/svg/outlined/chevron_left.svg?react";
import NextIcon from "@material-design-icons/svg/outlined/chevron_right.svg?react";
import CloseIcon from "@material-design-icons/svg/outlined/close.svg?react";
import {useEffect, useRef, type ComponentProps, type MouseEvent} from "react";
import GitHubIcon from "simple-icons/icons/github.svg?react";
import XIcon from "simple-icons/icons/x.svg?react";
import {
	forgetBackgroundIndex,
	getRandomDifferentBackgroundIndex,
	saveBackgroundIndex,
	stepBackgroundIndex,
} from "../lib/background.ts";
import {talentIds} from "../lib/selection.ts";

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

// The ::after keeps the pressable area from shrinking with the button, which would lose clicks near its edge.
const backgroundButtonClasses =
	"relative inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-white text-sm font-bold shadow-sm transition hover:bg-neutral-100 after:absolute after:-inset-[3%] after:rounded-full active:scale-95 active:bg-neutral-200";
const iconClasses = "size-5 fill-current";
const listClasses = "info-list mt-2 list-disc space-y-1.5 pl-5 wide:pl-7";
const nestedListClasses = "mt-1.5 list-disc space-y-1.5 pl-4 wide:pl-6";

/** Whether a press landed on the backdrop. The backdrop belongs to the dialog, so the press targets the dialog itself. */
function isOnBackdrop(event: MouseEvent<HTMLDialogElement>): boolean {
	if (event.target !== event.currentTarget) return false;
	const {left, right, top, bottom} = event.currentTarget.getBoundingClientRect();
	return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
}

/** A link that opens in a new tab, so the current fusion stays open. */
function Link(props: ComponentProps<"a">) {
	return <a target="_blank" className="font-bold text-[#bf4076] hover:text-[#db6d9a]" {...props} />;
}

export function InfoPanel({state, onClose, backgroundIndex, onBackgroundChange}: InfoPanelProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	// Selecting text by dragging past the panel's edge ends in a click on the backdrop.
	const pressedOnBackdrop = useRef(false);

	// A modal dialog takes focus and makes the page behind it inert. It closes after the closing
	// animation, and the browser hands focus back to the info button.
	useEffect(() => {
		const dialog = dialogRef.current!;
		if (state === "in" && !dialog.open) dialog.showModal();
		if (state !== "out" || !dialog.open) return;
		let isCancelled = false;
		void Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished)).then(() => {
			if (!isCancelled) dialog.close();
		});
		return () => {
			isCancelled = true;
		};
	}, [state]);

	// A background picked with prev/next is remembered across visits; a random one is not.
	function stepBackground(step: 1 | -1) {
		const newIndex = stepBackgroundIndex(backgroundIndex, step);
		saveBackgroundIndex(newIndex);
		onBackgroundChange(newIndex);
	}

	function randomizeBackground() {
		forgetBackgroundIndex();
		onBackgroundChange(getRandomDifferentBackgroundIndex(backgroundIndex));
	}

	return (
		<dialog
			ref={dialogRef}
			aria-label="Info"
			// Escape would close the dialog at once, without the animation.
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			// The browser can still close it at once, e.g. on Escape pressed twice in a row.
			onClose={() => state === "in" && onClose()}
			onPointerDown={(event) => {
				pressedOnBackdrop.current = isOnBackdrop(event);
			}}
			onClick={(event) => pressedOnBackdrop.current && isOnBackdrop(event) && onClose()}
			className={`fixed top-1/2 left-1/2 w-[80vw] rounded-[10px] bg-[whitesmoke] p-2.5 pt-9 text-[rgb(10%,10%,10%)] shadow-[0_0_7vmin_rgba(0,0,0,0.9)] [transform:translate(-50%,-50%)_scale(1)] backdrop:bg-transparent wide:h-[min(40rem,90vh)] wide:max-w-[60ch] ${stateClasses[state]}`}
		>
			<div
				aria-hidden
				className="absolute inset-0 rounded-[10px] bg-[url(/images/mogu.webp)] bg-size-[60%] bg-position-[101%_101%] bg-no-repeat opacity-45 wide:bg-size-[50%] wide:bg-position-[105%_105%]"
			/>
			<button
				type="button"
				aria-label="Close"
				onClick={onClose}
				className="absolute top-2.5 right-2.5 size-8 cursor-pointer rounded-md text-[#222222]"
			>
				<CloseIcon aria-hidden className="size-full fill-current" />
			</button>
			<div className="relative flex max-h-[60vh] w-full flex-col overflow-auto pb-4 wide:h-full wide:max-h-full wide:px-4">
				<h2 className="text-xl font-bold">Background Switcher</h2>
				<div className="mt-2 flex flex-wrap gap-2">
					<button
						type="button"
						onClick={() => stepBackground(-1)}
						className={`${backgroundButtonClasses} pr-3 pl-2`}
					>
						<PrevIcon aria-hidden className={iconClasses} />
						Prev
					</button>
					<button
						type="button"
						onClick={() => stepBackground(1)}
						className={`${backgroundButtonClasses} pr-2 pl-3`}
					>
						Next
						<NextIcon aria-hidden className={iconClasses} />
					</button>
					<button
						type="button"
						onClick={randomizeBackground}
						className={`${backgroundButtonClasses} pr-3 pl-2.5`}
					>
						<RandomIcon aria-hidden className={iconClasses} />
						Random
					</button>
				</div>
				<h2 className="mt-6 text-xl font-bold">Info</h2>
				<ul className={listClasses}>
					<li>Available talents: {talentIds.length}</li>
					<li>Possible combinations: {talentIds.length * (talentIds.length - 1)}</li>
				</ul>
				<h2 className="mt-6 text-xl font-bold">Credits</h2>
				<ul className={listClasses}>
					<li>
						Made by vaexenc{" "}
						<span className="ml-1 inline-flex gap-2 align-text-bottom">
							<Link
								href="https://github.com/vaexenc/hololive-fusion-generator"
								aria-label="GitHub repository"
							>
								<GitHubIcon aria-hidden className={iconClasses} />
							</Link>
							<Link href="https://x.com/vaexenc" aria-label="X / Twitter">
								<XIcon aria-hidden className={iconClasses} />
							</Link>
						</span>
					</li>
					<li>
						smol ame graphics by <Link href="https://x.com/walfieee">Walfie</Link>
					</li>
					<li>
						Okayu sprite from{" "}
						<Link href="https://www.youtube.com/watch?v=j6P_m6adkgc" lang="ja">
							もぐもぐYUMMY！
						</Link>
					</li>
					<li>
						Background graphics:
						<ul className={nestedListClasses}>
							<li>
								<Link href="https://www.youtube.com/watch?v=DlZYG2NVaqo">
									Hololive Alternative 30 sec teaser video
								</Link>
							</li>
							<li>
								<Link href="https://www.youtube.com/watch?v=3RxlzJWWzdY">
									Hololive Alternative full teaser video
								</Link>
							</li>
							<li>
								<Link href="https://alt.hololive.tv/en">Hololive Alternative website</Link>
							</li>
						</ul>
					</li>
					<li>
						<Link href="https://en.hololive.tv">Hololive</Link> /{" "}
						<Link href="https://cover-corp.com/">Cover Corporation</Link>
					</li>
					<li>
						Inspired by <Link href="https://pokemon.alexonsager.net/">Pokemon Fusion</Link>
					</li>
				</ul>
				<p className="mt-auto pt-8 text-sm">
					This is an independent fan project and is not affiliated with Hololive.
				</p>
			</div>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 -scale-x-100 animate-info-ame rounded-[10px] bg-[url(/images/loading-indicator.webp)] bg-size-[20%] bg-position-[100%_98%] bg-no-repeat wide:bg-size-[12%] wide:[animation-duration:50s]"
			/>
		</dialog>
	);
}
