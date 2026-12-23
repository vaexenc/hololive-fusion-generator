import {describe, expect, it} from "vitest";
import {customNames} from "../src/data/customNames.ts";
import * as name from "../src/lib/name.ts";
import {getTalentIdsAll} from "../src/lib/talent.ts";

describe("getFullNameStringById()", () => {
	it("returns 'Gawr Gura' on 'gura'", () => {
		expect(name.getFullNameStringById("gura")).toBe("Gawr Gura");
	});

	it("preserves IRyS's capitalization without a surname", () => {
		expect(name.getFullNameStringById("irys")).toBe("IRyS");
	});

	it("writes La+'s first name first", () => {
		expect(name.getFullNameStringById("laplus")).toBe("La+ Darknesss");
	});
});

describe("getFusionStringByIds()", () => {
	it("returns name unchanged when both talents are the same", () => {
		expect(name.getFusionStringByIds("gura", "gura")).toBe("Gawr Gura");
		expect(name.getFusionStringByIds("irys", "irys")).toBe("IRyS");
	});

	it("keeps the other talent's surname when IRyS comes first", () => {
		expect(name.getFusionStringByIds("irys", "gura")).toBe("Gawr Ira");
	});

	it("makes a single name with IRyS's capitals when IRyS comes second", () => {
		expect(name.getFusionStringByIds("gura", "irys")).toBe("GuRyS");
	});

	it("creates 'Takamori Killiope' from kiara and calli", () => {
		expect(name.getFusionStringByIds("kiara", "calli")).toBe("Takamori Killiope");
	});

	it("creates 'Morinashi Clara' from calli and kiara", () => {
		expect(name.getFusionStringByIds("calli", "kiara")).toBe("Morinashi Clara");
	});

	it("creates 'Ninonashi Inara' from ina and kiara", () => {
		expect(name.getFusionStringByIds("ina", "kiara")).toBe("Ninonashi Inara");
	});

	it("creates 'Usagawr Pekogura' from pekora and gura", () => {
		expect(name.getFusionStringByIds("pekora", "gura")).toBe("Usagawr Pekogura");
	});

	it("writes the first name first in every pair with La+", () => {
		expect(name.getFusionStringByIds("laplus", "laplus")).toBe("La+ Darknesss");
		expect(name.getFusionStringByIds("laplus", "sana")).toBe("Lana Darkumo");
		expect(name.getFusionStringByIds("pekora", "laplus")).toBe("Peko+ Usanesss");
		expect(name.getFusionStringByIds("laplus", "irys")).toBe("LaRyS");
		expect(name.getFusionStringByIds("irys", "laplus")).toBe("Ir+ Darknesss");
	});

	it("keeps the lowercase 'a' of 'a+ Sharknesss' from gura and laplus", () => {
		expect(name.getFusionStringByIds("gura", "laplus")).toBe("a+ Sharknesss");
	});
});

describe("customNames", () => {
	it.each(Object.keys(customNames))("'%s' names two existing talents", (key) => {
		const ids = key.split(" ");
		expect(ids).toHaveLength(2);
		for (const id of ids) expect(getTalentIdsAll()).toContain(id);
	});
});
