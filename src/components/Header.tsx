interface HeaderProps {
	onInfoOpen: () => void;
}

export function Header({onInfoOpen}: HeaderProps) {
	return (
		// The right padding leaves room for the info button's corners while it spins.
		<header className="relative flex items-center justify-between pt-1 pr-2.5 pl-4 tall:mb-1 wide:min-w-xl wide:pr-3.5">
			<h1 className="font-title text-2xl font-normal text-white lowercase text-shadow-title select-none wide:text-3xl">
				Hololive Fusion Generator
			</h1>
			<button
				type="button"
				aria-label="Info"
				aria-haspopup="dialog"
				onClick={onInfoOpen}
				// backface-hidden fixes flickering when resuming the rotation animation in Firefox.
				className="z-info-button size-10 animate-info-button cursor-pointer rounded-md bg-[url(/images/info-button.webp)] bg-contain bg-center bg-no-repeat backface-hidden [animation-play-state:paused] hover:bg-[url(/images/info-button-animated.webp)] hover:[animation-play-state:running] wide:size-12"
			/>
		</header>
	);
}
