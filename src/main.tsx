import "no-darkreader";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "./index.css";
import {App} from "./App.tsx";
import {decideBackgroundIndex} from "./lib/background.ts";
import {getInitialTalentIndices} from "./lib/selection.ts";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App
			initialTalentIndices={getInitialTalentIndices(window.location.search)}
			initialBackgroundIndex={decideBackgroundIndex()}
		/>
	</StrictMode>
);
