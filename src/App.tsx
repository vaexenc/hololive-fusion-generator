import {useState} from "react";
import {Background} from "./components/Background.tsx";
import {Header} from "./components/Header.tsx";
import {InfoPanel, type InfoState} from "./components/InfoPanel.tsx";
import {Result} from "./components/Result.tsx";
import {TalentSelect} from "./components/TalentSelect.tsx";
import {
	randomizeBoth,
	randomizeOne,
	stepTalentIndex,
	type Side,
	type TalentIndices
} from "./lib/selection.ts";
import {unitinuTypes} from "./lib/unitinu.ts";

interface AppProps {
	initialTalentIndices: TalentIndices;
	initialBackgroundIndex: number;
}

export function App({initialTalentIndices, initialBackgroundIndex}: AppProps) {
	const [talentIndices, setTalentIndices] = useState(initialTalentIndices);
	const [unitinuIndex, setUnitinuIndex] = useState(0);
	const [backgroundIndex, setBackgroundIndex] = useState(initialBackgroundIndex);
	const [infoState, setInfoState] = useState<InfoState>("hidden");

	function setTalentIndex(side: Side, talentIndex: number) {
		setTalentIndices(([first, second]) =>
			side === 0 ? [talentIndex, second] : [first, talentIndex]
		);
	}

	function renderTalentSelect(side: Side) {
		return (
			<TalentSelect
				side={side}
				talentIndex={talentIndices[side]}
				onSelect={(talentIndex) => setTalentIndex(side, talentIndex)}
				onStep={(step) => setTalentIndex(side, stepTalentIndex(talentIndices[side], step))}
				onRandom={() => setTalentIndices((indices) => randomizeOne(indices, side))}
			/>
		);
	}

	return (
		<>
			<Background backgroundIndex={backgroundIndex} />
			<Header onInfoOpen={() => setInfoState("in")} isInfoOpen={infoState === "in"} />
			<main className="flex w-full flex-wrap justify-around wide:absolute wide:inset-0 wide:m-auto wide:max-w-6xl wide:min-w-xl wide:flex-nowrap wide:items-center wide:justify-center">
				{renderTalentSelect(0)}
				<Result
					talentIndices={talentIndices}
					unitinuType={unitinuTypes[unitinuIndex]}
					onSwap={() => setTalentIndices(([first, second]) => [second, first])}
					onRandom={() => setTalentIndices(randomizeBoth)}
					onMirror={() => setUnitinuIndex((index) => (index + 1) % unitinuTypes.length)}
				/>
				{renderTalentSelect(1)}
			</main>
			<InfoPanel
				state={infoState}
				onClose={() => setInfoState("out")}
				backgroundIndex={backgroundIndex}
				onBackgroundChange={setBackgroundIndex}
			/>
		</>
	);
}
