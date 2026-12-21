import type {ComponentType, SVGProps} from "react";

interface IconButtonProps {
	Icon: ComponentType<SVGProps<SVGSVGElement>>;
	title: string;
	onClick: () => void;
	/** Size classes, e.g. "size-10". */
	className: string;
	/** Classes for the icon only, e.g. a fade that shouldn't dim the focus ring. A fade here also
	 * covers the shadow, as the shadow is on the icon too and a filter applies before opacity.
	 */
	iconClassName?: string;
	/** The dice icon has more white area, so it gets a lighter shadow. */
	lightShadow?: boolean;
}

export function IconButton({Icon, title, onClick, className, iconClassName = "", lightShadow}: IconButtonProps) {
	return (
		<button
			type="button"
			title={title}
			aria-label={title}
			onClick={onClick}
			className={`mx-1 cursor-pointer rounded-md text-white wide:mx-0.5 wide:transition-transform wide:duration-35 wide:hover:scale-120 wide:active:scale-90 ${className}`}
		>
			<Icon
				aria-hidden
				className={`size-full fill-current ${lightShadow ? "drop-shadow-icon-light" : "drop-shadow-icon"} ${iconClassName}`}
			/>
		</button>
	);
}
