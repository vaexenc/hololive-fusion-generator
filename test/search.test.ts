import {describe, expect, it} from "vitest";
import {searchTalents} from "../src/lib/search.ts";
import {talentIds} from "../src/lib/selection.ts";

describe("searchTalents()", () => {
	it("finds everyone in dropdown order for an empty query", () => {
		expect(searchTalents("")).toEqual(talentIds);
		expect(searchTalents("  ")).toEqual(talentIds);
	});

	it("finds talents by first or last name, ignoring case", () => {
		expect(searchTalents("suisei")).toEqual(["suisei"]);
		expect(searchTalents("HOSHIMACHI")).toEqual(["suisei"]);
		expect(searchTalents("irys")).toEqual(["irys"]);
	});

	it("takes the names in any order, also unfinished", () => {
		expect(searchTalents("gawr gura")).toEqual(["gura"]);
		expect(searchTalents("amelia wat")).toEqual(["ame"]);
	});

	it("puts names that start with the query before names that contain it", () => {
		expect(searchTalents("ame")).toEqual(["ame", "ayame", "watame", "elizabeth"]);
		expect(searchTalents("shira")).toEqual(["fubuki", "flare"]);
	});

	it("needs every word to match", () => {
		expect(searchTalents("shirakami flare")).toEqual([]);
		expect(searchTalents("nobody")).toEqual([]);
	});

	it("finds talents by id where the name is spelled differently", () => {
		expect(searchTalents("laplus")).toEqual(["laplus"]);
		expect(searchTalents("la+")).toEqual(["laplus"]);
		expect(searchTalents("bae")).toEqual(["bae"]);
	});

	it("ignores apostrophes", () => {
		for (const query of ["ina'nis", "ina’nis", "inanis"]) expect(searchTalents(query)).toEqual(["ina"]);
	});

	it("reads full-width letters", () => {
		expect(searchTalents("ｓｏｒａ")).toEqual(["sora", "sopia"]);
	});

	it("allows typos if nothing matches exactly", () => {
		expect(searchTalents("fubki")).toEqual(["fubuki"]);
		expect(searchTalents("korrone")).toEqual(["korone"]);
		expect(searchTalents("pekola")).toEqual(["pekora"]);
		expect(searchTalents("suisie")).toEqual(["suisei"]);
		expect(searchTalents("amelai watson")).toEqual(["ame"]);
	});

	it("allows typos in unfinished names", () => {
		expect(searchTalents("takanasi")).toEqual(["kiara"]);
		expect(searchTalents("hosho")[0]).toBe("marine");
	});

	it("puts the closest name first and leaves out names with more typos", () => {
		expect(searchTalents("hato")).toEqual(["haato", "bae"]);
		expect(searchTalents("kanada")).toEqual(["kanata", "kanade"]);
	});

	it("allows no typos in very short words and only one in short ones", () => {
		expect(searchTalents("xo")).toEqual([]);
		expect(searchTalents("zzz")).toEqual([]);
		expect(searchTalents("gxxa")).toEqual([]);
	});
});
