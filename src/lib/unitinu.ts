// Mirror mode ("unitinu"): cut the fusion down the face's center line and mirror one half.

export type UnitinuAngled = "none" | "up" | "down";

/** Which half gets mirrored, and how the cut tilts. Without a mirror there is no tilt. */
export type UnitinuType =
	| {side: "none"; angled: "none"}
	| {side: "left" | "right"; angled: UnitinuAngled};

export type MirroredUnitinuType = Exclude<UnitinuType, {side: "none"}>;

/** The mirror button cycles through these in order. */
export const unitinuTypes: readonly UnitinuType[] = [
	{side: "none", angled: "none"},
	{side: "left", angled: "none"},
	{side: "left", angled: "up"},
	{side: "left", angled: "down"},
	{side: "right", angled: "none"},
	{side: "right", angled: "up"},
	{side: "right", angled: "down"}
];
