import type {MouseEvent} from "react";

interface HeaderProps {
	isInfoOpen: boolean;
	onInfoOpen: () => void;
}

export function Header({isInfoOpen, onInfoOpen}: HeaderProps) {
	function onInfoClick(event: MouseEvent) {
		if (isInfoOpen) return;
		onInfoOpen();
		// Otherwise the info panel's outside-click handler would close it right away.
		event.stopPropagation();
	}

	return (
		// The right padding leaves room for the info button's corners while it spins.
		<header className="relative flex items-center justify-between pt-1 pr-2.5 pl-4 tall:mb-1 wide:min-w-xl wide:pr-3.5">
			<h1 className="font-title text-2xl font-normal text-white lowercase text-shadow-title select-none wide:text-3xl">
				Hololive Fusion Generator
			</h1>
			<button
				type="button"
				aria-label="Info"
				onClick={onInfoClick}
				// backface-hidden fixes flickering when resuming the rotation animation in Firefox.
				className="z-1000 size-10 animate-info-button cursor-pointer bg-[url(/images/info-button.webp)] bg-contain bg-center bg-no-repeat backface-hidden [animation-play-state:paused] hover:bg-[url(/images/info-button-animated.webp)] hover:[animation-play-state:running] wide:size-12"
			/>
		</header>
	);
}
