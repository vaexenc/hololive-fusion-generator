// Mirror mode ("unitinu"): cut the fusion down the face's center line and mirror one half.

export type UnitinuSide = "none" | "left" | "right";
export type UnitinuAngled = "none" | "up" | "down";

export interface UnitinuType {
	side: UnitinuSide;
	angled: UnitinuAngled;
}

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
