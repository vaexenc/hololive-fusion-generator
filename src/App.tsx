import {lazy, Suspense, useEffect, useState} from "react";
import {Background} from "./components/Background.tsx";
import {Header} from "./components/Header.tsx";
import {InfoPanel} from "./components/InfoPanel.tsx";
import {Result} from "./components/Result.tsx";
import {TalentSelect} from "./components/TalentSelect.tsx";
import type {TalentId} from "./data/talents.ts";
import {keepImages} from "./lib/loadImages.ts";
import {randomizeBoth, randomizeOne, talentIds, updatePairParams, type Side, type TalentPair} from "./lib/selection.ts";
import {getTalentImageUrl} from "./lib/talentImages.ts";

// The build leaves the editor out.
const TalentEditor = import.meta.env.DEV ? lazy(() => import("./dev/TalentEditor.tsx")) : undefined;

interface AppProps {
	initialPair: TalentPair;
	initialBackgroundIndex: number;
	/** Shows the talent editor (`?edit`, dev only). */
	isEditing: boolean;
}

export function App({initialPair, initialBackgroundIndex, isEditing}: AppProps) {
	const [pair, setPair] = useState(initialPair);
	const [backgroundIndex, setBackgroundIndex] = useState(initialBackgroundIndex);
	const [isInfoOpen, setIsInfoOpen] = useState(false);

	// Keeps the `f` and `s` URL parameters on the current picks. Browsers throw when the URL changes too often
	// (Safari: 100 times in 30 seconds), so this waits until the picks settle.
	useEffect(() => {
		const timeout = setTimeout(() => {
			const {pathname, search, hash} = window.location;
			const updated = updatePairParams(search, pair);
			if (updated !== search) window.history.replaceState(null, "", pathname + updated + hash);
		}, 300);
		return () => clearTimeout(timeout);
	}, [pair]);

	// The pictures in the dropdowns, which are only there while they are open. This runs after the effects of the components
	// inside, so the portrait's images load first.
	useEffect(() => keepImages(talentIds.map((id) => getTalentImageUrl(id, "small"))), []);

	function setTalent(side: Side, id: TalentId) {
		setPair(([first, second]) => (side === 0 ? [id, second] : [first, id]));
	}

	function renderTalentSelect(side: Side) {
		return (
			<TalentSelect
				side={side}
				talentId={pair[side]}
				onSelect={(id) => setTalent(side, id)}
				onRandom={() => setPair((current) => randomizeOne(current, side))}
			/>
		);
	}

	return (
		<>
			<Background backgroundIndex={backgroundIndex} />
			<Header onInfoOpen={() => setIsInfoOpen(true)} />
			<main className="flex w-full flex-wrap justify-around wide:absolute wide:inset-0 wide:m-auto wide:max-w-6xl wide:min-w-xl wide:flex-nowrap wide:items-center wide:justify-center">
				{renderTalentSelect(0)}
				<Result
					pair={pair}
					onSwap={() => setPair(([first, second]) => [second, first])}
					onRandom={() => setPair(randomizeBoth)}
				/>
				{renderTalentSelect(1)}
			</main>
			<InfoPanel
				isOpen={isInfoOpen}
				onClose={() => setIsInfoOpen(false)}
				backgroundIndex={backgroundIndex}
				onBackgroundChange={setBackgroundIndex}
			/>
			{TalentEditor && isEditing && (
				<Suspense>
					<TalentEditor pair={pair} />
				</Suspense>
			)}
		</>
	);
}
