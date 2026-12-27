import {describe, expect, it} from "vitest";
import {getTalentIdsAll} from "../src/lib/talent.ts";
import {getImageNames, getTalentImageUrl} from "../src/lib/talentImages.ts";

/** The files in static/images/talents/, as "<id>/<name>". */
const files = Object.keys(import.meta.glob("/static/images/talents/*/*.webp")).map((path) =>
	path.replace("/static/images/talents/", "").replace(".webp", ""),
);

describe("getImageNames()", () => {
	it.each(getTalentIdsAll())("lists exactly the files of '%s'", (id) => {
		const names = files.filter((file) => file.startsWith(`${id}/`)).map((file) => file.slice(id.length + 1));
		expect(names.sort()).toEqual(getImageNames(id).sort());
	});

	it("covers every folder", () => {
		const folders = new Set(files.map((file) => file.split("/")[0]));
		expect([...folders].sort()).toEqual(getTalentIdsAll().sort());
	});
});

describe("getTalentImageUrl()", () => {
	it("points into the talent's own folder", () => {
		expect(getTalentImageUrl("suisei", "eye-left")).toBe("/images/talents/suisei/eye-left.webp");
	});
});
