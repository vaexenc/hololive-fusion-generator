import ClearIcon from "@material-design-icons/svg/outlined/close.svg?react";
import SearchIcon from "@material-design-icons/svg/outlined/search.svg?react";
import {useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent} from "react";
import type {TalentId} from "../data/talents.ts";
import {getFullNameStringById} from "../lib/name.ts";
import {searchTalents} from "../lib/search.ts";
import {jumpTalent, stepTalent} from "../lib/selection.ts";
import {getTalentImageUrl} from "../lib/talent.ts";

interface TalentDropdownProps {
	/** The listbox's id, for the button's aria-controls. */
	id: string;
	/** Names the list for screen readers, e.g. "First talent". */
	label: string;
	isOpen: boolean;
	talentId: TalentId;
	/** Picks a talent and leaves the list open. */
	onPick: (talentId: TalentId) => void;
	onClose: () => void;
}

export function TalentDropdown({id, label, isOpen, talentId, onPick, onClose}: TalentDropdownProps) {
	const [query, setQuery] = useState("");
	const [hasSteppedSinceSearch, setHasSteppedSinceSearch] = useState(false);
	const searchRef = useRef<HTMLInputElement>(null);
	const entriesRef = useRef<HTMLDivElement>(null);
	const highlightedRef = useRef<HTMLDivElement>(null);

	// Each opening starts with the full list.
	if (!isOpen && query) setQuery("");

	const matches = searchTalents(query);
	// Typing highlights the best match without picking it. The arrow keys pick as they go.
	const highlightedId = query.trim() && !hasSteppedSinceSearch ? matches[0] : talentId;

	// Center the highlighted talent in the list, also while the list is hidden.
	useEffect(() => {
		const entries = entriesRef.current;
		const entry = highlightedRef.current;
		if (!entries || !entry) return;
		entries.scrollTop = entry.offsetTop - entries.offsetHeight / 2 + entry.offsetHeight / 2;
	}, [highlightedId, query, isOpen]);

	// The open dropdown holds focus, so keys reach it and screen readers follow the highlighted talent. On touch
	// screens that's the list, as focus in the search field would bring up the keyboard.
	useEffect(() => {
		if (!isOpen) return;
		const isTouch = window.matchMedia("(pointer: coarse)").matches;
		(isTouch ? entriesRef : searchRef).current!.focus({preventScroll: true});
	}, [isOpen]);

	function getOptionId(entryId: TalentId): string {
		return `${id}-${entryId}`;
	}

	function onEntryPointer(event: MouseEvent, entryId: TalentId) {
		if (event.button !== 0) return;
		onPick(entryId);
		onClose();
	}

	function onQueryChange(newQuery: string) {
		setQuery(newQuery);
		setHasSteppedSinceSearch(false);
	}

	function clearSearch() {
		onQueryChange("");
		searchRef.current!.focus({preventScroll: true});
	}

	/** How many entries fit in the list's visible part. */
	function getPageSize(): number {
		return Math.max(1, Math.floor(entriesRef.current!.clientHeight / highlightedRef.current!.offsetHeight));
	}

	// Selection follows the arrow keys, as the fusion updates live.
	function pickAndStay(entryId: TalentId) {
		onPick(entryId);
		setHasSteppedSinceSearch(true);
	}

	function onKeyDown(event: KeyboardEvent) {
		// Enter also confirms text in Japanese keyboards.
		if (event.nativeEvent.isComposing) return;
		if (event.key === "Escape") {
			onClose();
		} else if (event.key === "Enter") {
			if (highlightedId) {
				onPick(highlightedId);
				onClose();
			}
		} else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
			if (highlightedId) pickAndStay(stepTalent(highlightedId, event.key === "ArrowUp" ? -1 : 1, matches));
		} else if (event.key === "PageUp" || event.key === "PageDown") {
			const step = event.key === "PageUp" ? -1 : 1;
			if (highlightedId) pickAndStay(jumpTalent(highlightedId, step * getPageSize(), matches));
		} else if ((event.key === "Home" || event.key === "End") && !query) {
			// With text in the search field, these move the cursor.
			pickAndStay(matches[event.key === "Home" ? 0 : matches.length - 1]);
		} else {
			return;
		}
		event.preventDefault();
	}

	// Tab, or a press outside, takes focus away.
	function onBlur(event: FocusEvent) {
		if (!event.currentTarget.contains(event.relatedTarget)) onClose();
	}

	const highlightedOptionId = highlightedId && getOptionId(highlightedId);

	return (
		<div
			onKeyDown={onKeyDown}
			onBlur={onBlur}
			// Clicks that reach the document close the dropdown.
			onClick={(event) => event.stopPropagation()}
			className={`relative z-500 w-full self-start ${isOpen ? "visible" : "invisible"}`}
		>
			<div className="absolute z-100 w-full rounded-b-lg bg-[linear-gradient(rgba(95%,95%,95%,0.9),rgba(85%,85%,85%,0.85))] pb-2 wide:bg-[linear-gradient(rgba(100%,100%,100%,0.5),rgba(90%,90%,90%,0.05))]">
				<div className="relative mb-1">
					<SearchIcon
						aria-hidden
						className="pointer-events-none absolute inset-y-0 left-2.5 my-auto size-6 fill-current drop-shadow-icon wide:left-4"
					/>
					<input
						ref={searchRef}
						type="text"
						role="combobox"
						aria-label="Search talents"
						aria-expanded={isOpen}
						aria-controls={id}
						aria-autocomplete="list"
						aria-activedescendant={highlightedOptionId}
						placeholder="Search"
						autoComplete="off"
						autoCorrect="off"
						autoCapitalize="none"
						spellCheck={false}
						enterKeyHint="done"
						value={query}
						onChange={(event) => onQueryChange(event.target.value)}
						// The line below stands in for the focus ring. The indent leaves room for the text shadow.
						className="h-10 w-full border-b border-white/40 pr-10 pl-11 indent-2 text-shadow-box placeholder:text-white placeholder:opacity-65 focus:border-white focus:shadow-none focus:outline-none"
					/>
					{query && (
						<button
							type="button"
							title="Clear search"
							aria-label="Clear search"
							// Tab leaves the dropdown, also with text in the field.
							tabIndex={-1}
							// Keeps focus in the field, so a phone's keyboard stays up.
							onMouseDown={(event) => event.preventDefault()}
							onClick={clearSearch}
							className="group/button absolute top-0 right-0 size-10 cursor-pointer p-2"
						>
							{/* The icon scales instead of the button, see IconButton. */}
							<ClearIcon
								aria-hidden
								className="size-full fill-current drop-shadow-icon wide:group-hover/button:scale-120 wide:group-active/button:scale-90"
							/>
						</button>
					)}
				</div>
				<div
					ref={entriesRef}
					id={id}
					role="listbox"
					tabIndex={-1}
					aria-label={label}
					aria-activedescendant={highlightedOptionId}
					// Keeps focus in the search field, so that typing works after scrolling with the scrollbar.
					onMouseDown={(event) => event.button === 0 && event.preventDefault()}
					className="relative max-h-80 overflow-y-auto wide:max-h-52 wide:scrollbar-light"
				>
					{matches.map((entryId) => {
						const isHighlighted = entryId === highlightedId;
						return (
							<div
								key={entryId}
								ref={isHighlighted ? highlightedRef : undefined}
								id={getOptionId(entryId)}
								role="option"
								aria-selected={isHighlighted}
								// mouseup too, so pressing elsewhere and releasing on an entry picks it.
								onClick={(event) => onEntryPointer(event, entryId)}
								onMouseUp={(event) => onEntryPointer(event, entryId)}
								className={`flex items-center p-1 pl-1.5 select-none hover:bg-[rgba(95%,95%,95%,0.4)] wide:pl-3 ${
									isHighlighted
										? "bg-white/60 wide:bg-transparent wide:bg-[linear-gradient(90deg,rgba(100%,100%,100%,0.8)_2%,transparent_2%)] wide:hover:bg-[rgba(95%,95%,95%,0.4)]"
										: ""
								}`}
							>
								<div
									className="mr-1.5 size-10 shrink-0 rounded-[0.2em] bg-white bg-cover bg-center bg-no-repeat wide:size-8"
									style={{
										backgroundImage: `url(${getTalentImageUrl(entryId, "small")})`,
									}}
								/>
								<div className="overflow-hidden text-ellipsis wide:whitespace-nowrap">
									{getFullNameStringById(entryId)}
								</div>
							</div>
						);
					})}
				</div>
				<p role="status" className="px-3 py-1 text-center empty:p-0">
					{matches.length === 0 && "No results"}
				</p>
			</div>
		</div>
	);
}
