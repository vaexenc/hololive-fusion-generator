import {lazy, Suspense, useEffect, useState} from "react";
import {Background} from "./components/Background.tsx";
import {Header} from "./components/Header.tsx";
import {InfoPanel, type InfoState} from "./components/InfoPanel.tsx";
import {Result} from "./components/Result.tsx";
import {TalentSelect} from "./components/TalentSelect.tsx";
import {
	randomizeBoth,
	randomizeOne,
	stepTalent,
	updatePairParams,
	type Side,
	type TalentPair,
} from "./lib/selection.ts";
import {unitinuTypes} from "./lib/unitinu.ts";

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
	// Counts the talent editor's redraws.
	const [revision, setRevision] = useState(0);
	const [unitinuIndex, setUnitinuIndex] = useState(0);
	const [backgroundIndex, setBackgroundIndex] = useState(initialBackgroundIndex);
	const [infoState, setInfoState] = useState<InfoState>("hidden");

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

	function setTalent(side: Side, id: string) {
		setPair(([first, second]) => (side === 0 ? [id, second] : [first, id]));
	}

	function renderTalentSelect(side: Side) {
		return (
			<TalentSelect
				side={side}
				talentId={pair[side]}
				onSelect={(id) => setTalent(side, id)}
				onStep={(step) => setTalent(side, stepTalent(pair[side], step))}
				onRandom={() => setPair((current) => randomizeOne(current, side))}
			/>
		);
	}

	return (
		<>
			<Background backgroundIndex={backgroundIndex} />
			<Header onInfoOpen={() => setInfoState("in")} />
			<main className="flex w-full flex-wrap justify-around wide:absolute wide:inset-0 wide:m-auto wide:max-w-6xl wide:min-w-xl wide:flex-nowrap wide:items-center wide:justify-center">
				{renderTalentSelect(0)}
				<Result
					pair={pair}
					unitinuType={unitinuTypes[unitinuIndex]}
					onSwap={() => setPair(([first, second]) => [second, first])}
					onRandom={() => setPair(randomizeBoth)}
					onMirror={() => setUnitinuIndex((index) => (index + 1) % unitinuTypes.length)}
					revision={revision}
				/>
				{renderTalentSelect(1)}
			</main>
			<InfoPanel
				state={infoState}
				onClose={() => setInfoState("out")}
				backgroundIndex={backgroundIndex}
				onBackgroundChange={setBackgroundIndex}
			/>
			{TalentEditor && isEditing && (
				<Suspense>
					<TalentEditor pair={pair} onRedraw={() => setRevision((count) => count + 1)} />
				</Suspense>
			)}
		</>
	);
}
