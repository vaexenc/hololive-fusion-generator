import {getBackgroundUrl} from "../lib/background.ts";

export function Background({backgroundIndex}: {backgroundIndex: number}) {
	return (
		<div
			className="fixed top-0 left-0 z-background h-screen w-full bg-cover bg-center bg-no-repeat [filter:contrast(110%)_brightness(95%)]"
			style={{backgroundImage: `url(${getBackgroundUrl(backgroundIndex)})`}}
		/>
	);
}
