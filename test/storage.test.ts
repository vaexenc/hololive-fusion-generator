import {expect, it} from "vitest";
import {loadItem, removeItem, saveItem} from "../src/lib/storage.ts";

it("doesn't throw if the browser blocks localStorage", () => {
	Object.defineProperty(globalThis, "localStorage", {
		get() {
			throw new Error("blocked");
		},
	});
	expect(loadItem("key")).toBeNull();
	expect(() => saveItem("key", "value")).not.toThrow();
	expect(() => removeItem("key")).not.toThrow();
});
