import "no-darkreader";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {App} from "./App.tsx";
import {decideBackgroundIndex} from "./lib/background.ts";
import {getInitialPair} from "./lib/selection.ts";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App
			initialPair={getInitialPair(window.location.search)}
			initialBackgroundIndex={decideBackgroundIndex()}
		/>
	</StrictMode>
);
