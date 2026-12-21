import {useEffect, useRef, type KeyboardEvent, type MouseEvent} from "react";
import {getFullNameStringById} from "../lib/name.ts";
import {talentIds} from "../lib/selection.ts";
import {getTalentImageUrl} from "../lib/talent.ts";

interface TalentDropdownProps {
	/** The listbox's id, for the button's aria-controls. */
	id: string;
	/** Names the list for screen readers, e.g. "First talent". */
	label: string;
	isOpen: boolean;
	talentId: string;
	/** Picks a talent and leaves the list open. */
	onPick: (talentId: string) => void;
	onStep: (step: 1 | -1) => void;
	onClose: () => void;
}

export function TalentDropdown({id, label, isOpen, talentId, onPick, onStep, onClose}: TalentDropdownProps) {
	const entriesRef = useRef<HTMLDivElement>(null);
	const highlightedRef = useRef<HTMLDivElement>(null);

	// Center the current talent in the list, also while the list is hidden.
	useEffect(() => {
		const entries = entriesRef.current;
		const entry = highlightedRef.current;
		if (!entries || !entry) return;
		entries.scrollTop = entry.offsetTop - entries.offsetHeight / 2 + entry.offsetHeight / 2;
	}, [talentId, isOpen]);

	// The open list holds focus, so arrow keys reach it and screen readers follow the current talent.
	useEffect(() => {
		if (isOpen) entriesRef.current!.focus({preventScroll: true});
	}, [isOpen]);

	function getOptionId(entryId: string): string {
		return `${id}-${entryId}`;
	}

	function onEntryPointer(event: MouseEvent, entryId: string) {
		if (event.button !== 0) return;
		onPick(entryId);
		onClose();
	}

	// Selection follows the arrow keys, as the fusion updates live.
	function onKeyDown(event: KeyboardEvent) {
		if (event.key === "ArrowUp") onStep(-1);
		else if (event.key === "ArrowDown") onStep(1);
		else if (event.key === "Home") onPick(talentIds[0]);
		else if (event.key === "End") onPick(talentIds[talentIds.length - 1]);
		else if (event.key === "Enter" || event.key === "Escape") onClose();
		else return;
		event.preventDefault();
	}

	return (
		<div className={`relative z-500 w-full self-start ${isOpen ? "visible" : "invisible"}`}>
			<div className="absolute z-100 w-full rounded-b-lg bg-[linear-gradient(rgba(95%,95%,95%,0.9),rgba(85%,85%,85%,0.85))] wide:bg-[linear-gradient(rgba(100%,100%,100%,0.5),rgba(90%,90%,90%,0.05))]">
				<div
					ref={entriesRef}
					id={id}
					role="listbox"
					tabIndex={-1}
					aria-label={label}
					aria-activedescendant={getOptionId(talentId)}
					onKeyDown={onKeyDown}
					// Tab, or a press outside, takes focus away.
					onBlur={onClose}
					className="relative my-2 max-h-96 overflow-y-auto wide:max-h-60 wide:scrollbar-light"
				>
					{talentIds.map((entryId) => {
						const isHighlighted = entryId === talentId;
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
			</div>
		</div>
	);
}
