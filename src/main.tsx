import "no-darkreader";
import {StrictMode, type ComponentProps} from "react";
import {createRoot} from "react-dom/client";
import {App} from "./App.tsx";
import {decideBackgroundIndex} from "./lib/background.ts";
import {getInitialPair} from "./lib/selection.ts";

// Dev only: `?edit` opens the talent editor. Its kept changes apply before the first draw. The build leaves it out.
let Editor: ComponentProps<typeof App>["Editor"];
if (import.meta.env.DEV && new URLSearchParams(window.location.search).has("edit")) {
	(await import("./dev/talentEdits.ts")).restoreEdits();
	Editor = (await import("./dev/TalentEditor.tsx")).TalentEditor;
}

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App
			initialPair={getInitialPair(window.location.search)}
			initialBackgroundIndex={decideBackgroundIndex()}
			Editor={Editor}
		/>
	</StrictMode>,
);
