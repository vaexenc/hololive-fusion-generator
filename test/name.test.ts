import {describe, expect, it} from "vitest";
import * as name from "../src/lib/name.ts";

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
