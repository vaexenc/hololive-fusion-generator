import {useEffect, useRef, type MouseEvent} from "react";
import {getFullNameStringById} from "../lib/name.ts";
import {talentIds} from "../lib/selection.ts";
import {getTalentImageUrl} from "../lib/talent.ts";

interface TalentDropdownProps {
	isOpen: boolean;
	talentIndex: number;
	onSelect: (talentIndex: number) => void;
}

export function TalentDropdown({isOpen, talentIndex, onSelect}: TalentDropdownProps) {
	const entriesRef = useRef<HTMLDivElement>(null);
	const highlightedRef = useRef<HTMLDivElement>(null);

	// Center the current talent in the list, also while the list is hidden.
	useEffect(() => {
		const entries = entriesRef.current;
		const entry = highlightedRef.current;
		if (!entries || !entry) return;
		entries.scrollTop = entry.offsetTop - entries.offsetHeight / 2 + entry.offsetHeight / 2;
	}, [talentIndex, isOpen]);

	function onEntryPointer(event: MouseEvent, index: number) {
		if (event.button !== 0) return;
		onSelect(index);
	}

	return (
		<div className={`relative z-500 w-full self-start ${isOpen ? "visible" : "invisible"}`}>
			<div className="absolute z-100 w-full rounded-b-lg bg-[linear-gradient(rgba(95%,95%,95%,0.9),rgba(85%,85%,85%,0.85))] wide:bg-[linear-gradient(rgba(100%,100%,100%,0.5),rgba(90%,90%,90%,0.05))]">
				<div
					ref={entriesRef}
					className="relative my-2 max-h-96 overflow-y-auto wide:max-h-60 wide:scrollbar-light"
				>
					{talentIds.map((id, index) => {
						const isHighlighted = index === talentIndex;
						return (
							<div
								key={id}
								ref={isHighlighted ? highlightedRef : undefined}
								// mouseup too, so pressing elsewhere and releasing on an entry picks it.
								onClick={(event) => onEntryPointer(event, index)}
								onMouseUp={(event) => onEntryPointer(event, index)}
								className={`flex items-center p-1 pl-1.5 select-none hover:bg-[rgba(95%,95%,95%,0.4)] wide:pl-3 ${
									isHighlighted
										? "bg-white/60 wide:bg-transparent wide:bg-[linear-gradient(90deg,rgba(100%,100%,100%,0.8)_2%,transparent_2%)] wide:hover:bg-[rgba(95%,95%,95%,0.4)]"
										: ""
								}`}
							>
								<div
									className="mr-1.5 size-10 shrink-0 rounded-[0.2em] bg-white bg-cover bg-center bg-no-repeat wide:size-8"
									style={{backgroundImage: `url(${getTalentImageUrl(id, "small")})`}}
								/>
								<div className="overflow-hidden text-ellipsis wide:whitespace-nowrap">
									{getFullNameStringById(id)}
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
}
