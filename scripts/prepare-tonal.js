// Usage: node scripts/prepare-tonal.js <id> <portrait>
// Makes a talent's tonal-base.webp from the full-size RGBA portrait at the given path.
// Overwrites the existing file. Only Gura's is still this script's output; the others were repaired later.
// Run with Node and ImageMagick 7. Only the old clean skin patches are needed
// from base.webp. The rest of the plate comes from the full-size RGBA portrait.
import {execFileSync} from "node:child_process";
import {resolve} from "node:path";

const __dirname = import.meta.dirname;

const patches = {
	botan: ["rectangle 398,260 620,362", "rectangle 483,366 528,405", "rectangle 484,413 540,440"],
	suisei: ["rectangle 365,342 635,456", "rectangle 474,440 515,482", "rectangle 462,485 538,517"],
	towa: ["rectangle 356,305 640,403", "rectangle 480,401 507,432", "rectangle 474,452 532,477"],
	gura: ["rectangle 333,403 667,482", "rectangle 487,491 512,520", "rectangle 454,550 545,578"],
	ollie: ["rectangle 348,420 647,510", "rectangle 473,490 524,550", "rectangle 443,545 557,623"]
};

function refineStreaks(dir, pixels) {
	// Inside Gura's silver bangs the old accent mask has horizontal bands.
	// Isolate the blue streaks by chroma where the two masks overlap.
	function readAlpha(name) {
		return execFileSync("magick", [
			resolve(dir, name), "-alpha", "extract", "-depth", "8", "gray:-"
		]);
	}
	const hair = readAlpha("hair-0.webp");
	const streaks = readAlpha("hair-1.webp");
	for (let i = 0; i < hair.length; i++) {
		const blue = pixels[i * 4 + 2] - pixels[i * 4];
		const tint = Math.min(1, Math.max(0, (blue - 12) / 28));
		streaks[i] = Math.round(streaks[i] * (1 - (1 - tint) * hair[i] / 255));
	}
	execFileSync("magick", [
		"-size", "1000x1000", "xc:black", "-depth", "8", "gray:-",
		"-compose", "CopyOpacity", "-composite", "-define", "webp:lossless=true",
		resolve(dir, "tonal-hair-1.webp")
	], {input: streaks});
}

// Fits the portrait to the frame of base.webp.
const framing = {
	botan: ["-resize", "986x986", "-background", "none", "-gravity", "South", "-extent", "1000x1000", "+gravity"],
	towa: ["-crop", "2720x2720+778+374", "+repage"]
};

const [id, portrait] = process.argv.slice(2);
const regions = patches[id];
if (!regions || !portrait) {
	console.error("Usage: node scripts/prepare-tonal.js <id> <portrait>");
	console.error("Ids: " + Object.keys(patches).join(", "));
	process.exit(1);
}
const dir = resolve(__dirname, "../static/images/talents", id);
const pixels = execFileSync("magick", [
	resolve(portrait), ...(framing[id] ?? []),
	// Avoid bright ringing along Towa's jacket seams and Ollie's pale hair streaks.
	"-filter", id === "towa" || id === "ollie" ? "Triangle" : "Lanczos", "-resize", "1000x1000",
	"(", resolve(dir, "base.webp"), "(", "-size", "1000x1000", "xc:black",
	"-fill", "white", "-draw", regions.join(" "), "-blur", "0x2", ")",
	"-alpha", "off", "-compose", "CopyOpacity", "-composite", ")",
	"-compose", "Over", "-composite", "-depth", "8", "rgba:-"
], {maxBuffer: 4000000});

if (id === "gura") refineStreaks(dir, pixels);

// Neutralize the old dye at antialiased edges, retaining HSL lightness.
// Towa's purple and pink both have more blue than green.
for (let i = 0; i < pixels.length; i += 4) {
	const r = pixels[i];
	const g = pixels[i + 1];
	const b = pixels[i + 2];
	const dye = id === "towa" ? b - g : id === "ollie" ? r - g : b - r;
	const amount = Math.max(0, Math.min(1, (dye - 12) / 28));
	const light = (Math.max(r, g, b) + Math.min(r, g, b)) / 2;
	for (let c = i; c < i + 3; c++) {
		pixels[c] = Math.round(pixels[c] + (light - pixels[c]) * amount);
	}
}
execFileSync("magick", [
	"-size", "1000x1000", "-depth", "8", "rgba:-", "-define", "webp:lossless=true",
	resolve(dir, "tonal-base.webp")
], {input: pixels});
