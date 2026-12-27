import RandomIcon from "@material-design-icons/svg/outlined/casino.svg?react";
import DownIcon from "@material-design-icons/svg/outlined/keyboard_arrow_down.svg?react";
import UpIcon from "@material-design-icons/svg/outlined/keyboard_arrow_up.svg?react";
import {useId, useRef, useState} from "react";
import type {TalentId} from "../data/talents.ts";
import {getFullNameStringById} from "../lib/name.ts";
import {stepTalent, type Side} from "../lib/selection.ts";
import {getTalentImageUrl} from "../lib/talentImages.ts";
import {IconButton} from "./IconButton.tsx";
import {TalentDropdown} from "./TalentDropdown.tsx";

interface TalentSelectProps {
	side: Side;
	talentId: TalentId;
	onSelect: (talentId: TalentId) => void;
	onRandom: () => void;
}

const sideNames = ["First talent", "Second talent"];

const sideClasses = {
	container: ["wide:order-1 wide:ml-4", "wide:order-3 wide:mr-4"],
	box: ["mr-0 wide:rotate-y-5", "ml-0 wide:-rotate-y-5"],
};

export function TalentSelect({side, talentId, onSelect, onRandom}: TalentSelectProps) {
	const [isOpen, setIsOpen] = useState(false);
	const sectionRef = useRef<HTMLElement>(null);
	const portraitRef = useRef<HTMLButtonElement>(null);
	const listboxId = useId();

	function openDropdown() {
		setIsOpen(true);
	}

	function closeDropdown() {
		// The list goes away, so focus in it goes back to the portrait button.
		if (sectionRef.current!.contains(document.activeElement)) portraitRef.current!.focus({preventScroll: true});
		setIsOpen(false);
	}

	const hiddenWhileOpen = isOpen ? "invisible" : "";
	const sideName = sideNames[side];
	const talentName = getFullNameStringById(talentId);

	return (
		<section
			ref={sectionRef}
			className={`basis-[46%] tall:basis-[48%] wide:m-auto wide:grow wide:basis-[60%] wide:perspective-[max(calc(900px_-_60vw),200px)] ${sideClasses.container[side]}`}
		>
			<h2 className="sr-only">{sideName}</h2>
			<div className={`m-1 p-1 text-white text-shadow-box wide:m-0 wide:p-0 ${sideClasses.box[side]}`}>
				<div className="flex size-full flex-col items-center">
					<button
						ref={portraitRef}
						type="button"
						aria-label={`${sideName}: ${talentName}`}
						aria-haspopup="listbox"
						aria-expanded={isOpen}
						aria-controls={isOpen ? listboxId : undefined}
						onClick={isOpen ? closeDropdown : openDropdown}
						// Keeps focus in the open dropdown. Losing it would close the dropdown, and the click would reopen it.
						onMouseDown={(event) => isOpen && event.preventDefault()}
						className={`aspect-square w-full cursor-pointer rounded-lg bg-white bg-cover bg-center wide:hover:brightness-108 ${isOpen ? "rounded-b-none" : ""}`}
						style={{backgroundImage: `url(${getTalentImageUrl(talentId, "medium")})`}}
					/>
					{isOpen && (
						<TalentDropdown
							id={listboxId}
							label={sideName}
							talentId={talentId}
							onPick={onSelect}
							onClose={closeDropdown}
						/>
					)}
					<div
						className={`min-h-8 text-center font-medium select-none wide:mt-1 wide:min-h-12 wide:text-2xl ${hiddenWhileOpen}`}
					>
						{/* Hidden from screen readers and Tab: the portrait button does the same and says the name. */}
						<button
							type="button"
							tabIndex={-1}
							aria-hidden
							onClick={openDropdown}
							className="block cursor-pointer [text-shadow:inherit] [word-break:break-word] tall:mt-1"
						>
							{talentName}
						</button>
					</div>
					<div className={`flex ${hiddenWhileOpen}`}>
						<IconButton
							Icon={UpIcon}
							title={`Previous ${sideName.toLowerCase()}`}
							onClick={() => onSelect(stepTalent(talentId, -1))}
							className="size-10"
						/>
						<IconButton
							Icon={DownIcon}
							title={`Next ${sideName.toLowerCase()}`}
							onClick={() => onSelect(stepTalent(talentId, 1))}
							className="size-10"
						/>
						<IconButton
							Icon={RandomIcon}
							title={`Random ${sideName.toLowerCase()}`}
							onClick={onRandom}
							className="size-10"
							lightShadow
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
