import "no-darkreader";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {App} from "./App.tsx";
import {decideBackgroundIndex} from "./lib/background.ts";
import {getInitialPair} from "./lib/selection.ts";

// Dev only: `?edit` opens the talent editor. Its kept changes apply before the first draw.
const isEditing = import.meta.env.DEV && new URLSearchParams(window.location.search).has("edit");
if (isEditing) (await import("./dev/talentEdits.ts")).restoreEdits();

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App
			initialPair={getInitialPair(window.location.search)}
			initialBackgroundIndex={decideBackgroundIndex()}
			isEditing={isEditing}
		/>
	</StrictMode>,
);
