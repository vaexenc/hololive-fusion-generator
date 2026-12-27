import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {drawFused, drawOriginal} from "../src/lib/draw.ts";
import {drawHappyFused, drawHappyOriginal} from "../src/lib/drawHappy.ts";
import {getPlanUrls, planFusion} from "../src/lib/fusionPlan.ts";
import type {
	getFusion as GetFusion,
	getHappyFusion as GetHappyFusion,
	prefetchFusions as PrefetchFusions,
} from "../src/lib/fusions.ts";

vi.mock("../src/lib/draw.ts", () => ({drawFused: vi.fn(), drawOriginal: vi.fn()}));
vi.mock("../src/lib/drawHappy.ts", () => ({drawHappyFused: vi.fn(), drawHappyOriginal: vi.fn()}));

const drawings = [drawFused, drawOriginal, drawHappyFused, drawHappyOriginal].map((draw) => vi.mocked(draw));
let getFusion: typeof GetFusion;
let getHappyFusion: typeof GetHappyFusion;
let prefetchFusions: typeof PrefetchFusions;

beforeEach(async () => {
	for (const draw of drawings) draw.mockReset().mockImplementation(async () => ({}) as HTMLCanvasElement);
	// Each test starts with no fusions kept.
	vi.resetModules();
	({getFusion, getHappyFusion, prefetchFusions} = await import("../src/lib/fusions.ts"));
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("getFusion()", () => {
	it("draws the fusion, or the original for the same talent twice", async () => {
		await getFusion("gura", "ame");
		expect(drawFused).toHaveBeenCalledExactlyOnceWith("gura", "ame");
		await getFusion("gura", "gura");
		expect(drawOriginal).toHaveBeenCalledExactlyOnceWith("gura");
	});

	it("draws a pair once, also while it is still being drawn", async () => {
		const fusion = getFusion("gura", "ame");
		expect(getFusion("gura", "ame")).toBe(fusion);
		await fusion;
		expect(getFusion("gura", "ame")).toBe(fusion);
		expect(drawFused).toHaveBeenCalledTimes(1);
	});

	it("keeps the four used last", () => {
		const first = getFusion("gura", "ame");
		const second = getFusion("gura", "ina");
		void getFusion("gura", "kiara");
		void getFusion("gura", "calli");
		// Using the oldest again keeps it, so the second is dropped for the fifth.
		expect(getFusion("gura", "ame")).toBe(first);
		void getFusion("gura", "irys");
		expect(getFusion("gura", "ame")).toBe(first);
		expect(getFusion("gura", "ina")).not.toBe(second);
	});

	it("draws a pair again when one of its talents was replaced", async () => {
		const {getTalentById, replaceTalents} = await import("../src/lib/talent.ts");
		const fusion = getFusion("gura", "ame");
		const other = getFusion("gura", "ina");
		replaceTalents({ame: {...getTalentById("ame")}});
		const redrawn = getFusion("gura", "ame");
		expect(redrawn).not.toBe(fusion);
		expect(getFusion("gura", "ame")).toBe(redrawn);
		expect(getFusion("gura", "ina")).toBe(other);
	});

	it("tries again after a failed draw", async () => {
		vi.mocked(drawFused).mockRejectedValueOnce(new Error("Could not load"));
		await expect(getFusion("gura", "ame")).rejects.toThrow("Could not load");
		await expect(getFusion("gura", "ame")).resolves.toBeDefined();
	});
});

describe("getHappyFusion()", () => {
	it("draws happy eyes, and is kept apart from the normal fusion", async () => {
		const fusion = getFusion("gura", "ame");
		expect(getHappyFusion("gura", "ame")).not.toBe(fusion);
		expect(drawHappyFused).toHaveBeenCalledExactlyOnceWith("gura", "ame");
		await getHappyFusion("gura", "gura");
		expect(drawHappyOriginal).toHaveBeenCalledExactlyOnceWith("gura");
		expect(getFusion("gura", "ame")).toBe(fusion);
	});

	it("doesn't take the place of another pair", () => {
		const others = ["ame", "ina", "kiara", "calli"] as const;
		const draw = () => others.map((id) => [getFusion("gura", id), getHappyFusion("gura", id)]);
		const fusions = draw();
		for (const [i, [normal, happy]] of draw().entries()) {
			expect(normal).toBe(fusions[i][0]);
			expect(happy).toBe(fusions[i][1]);
		}
	});

	it("is drawn again when one of its talents was replaced", async () => {
		const {getTalentById, replaceTalents} = await import("../src/lib/talent.ts");
		const happy = getHappyFusion("gura", "ame");
		replaceTalents({ame: {...getTalentById("ame")}});
		void getFusion("gura", "ame");
		expect(getHappyFusion("gura", "ame")).not.toBe(happy);
	});

	it("tries again after a failed draw, and keeps the normal fusion", async () => {
		const fusion = getFusion("gura", "ame");
		vi.mocked(drawHappyFused).mockRejectedValueOnce(new Error("Could not load"));
		await expect(getHappyFusion("gura", "ame")).rejects.toThrow("Could not load");
		await expect(getHappyFusion("gura", "ame")).resolves.toBeDefined();
		expect(getFusion("gura", "ame")).toBe(fusion);
	});
});

describe("prefetchFusions()", () => {
	it("downloads each image of the pairs once, and only the original for the same talent twice", () => {
		const urls: string[] = [];
		class FakeImage {
			set src(url: string) {
				urls.push(url);
			}
		}
		vi.stubGlobal("Image", FakeImage);
		prefetchFusions([["gura", "gura"]]);
		expect(urls).toEqual(["/images/talents/gura/original.webp"]);
		urls.length = 0;
		prefetchFusions([
			["gura", "ame"],
			["gura", "ame"],
		]);
		expect(urls).toEqual([...new Set(getPlanUrls(planFusion("gura", "ame")))]);
	});
});
