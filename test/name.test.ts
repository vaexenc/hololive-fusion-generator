import {describe, expect, it, vi} from "vitest";
import * as name from "../src/lib/name.ts";
import * as talent from "../src/lib/talent.ts";

describe("getFullNameStringById()", () => {
	it("returns 'Gawr Gura' on 'gura'", () => {
		expect(name.getFullNameStringById("gura")).toBe("Gawr Gura");
	});
});

describe("getFusionStringByIds()", () => {
	it("returns name unchanged when both talents are the same", () => {
		expect(name.getFusionStringByIds("gura", "gura")).toBe("Gawr Gura");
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
});

describe("printAllNameVariationsForTalent()", () => {
	it("calls console.log() the correct amount of times", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
		name.printAllNameVariationsForTalent("gura");
		expect(logSpy).toHaveBeenCalledTimes((talent.getTalentCountAll() - 1) * 2);
		logSpy.mockRestore();
	});
});

describe("printAllNameVariations()", () => {
	it("calls console.log() the correct amount of times", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
		name.printAllNameVariations();
		expect(logSpy).toHaveBeenCalledTimes(talent.calculateTalentVariationsAll());
		logSpy.mockRestore();
	});
});

describe("printAllNameVariationsForTalent() output", () => {
	it("prints talent names, not 'Undefined Undefined'", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
		name.printAllNameVariationsForTalent("gura");
		expect(logSpy).toHaveBeenCalledWith(expect.stringMatching(/^Gawr Gura \+ \w/));
		expect(logSpy).not.toHaveBeenCalledWith(expect.stringContaining("Undefined"));
		logSpy.mockRestore();
	});
});
