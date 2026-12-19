// Match the body's measured lightness levels to the donor's colors, from ink
// through the local midtone to specular highlights.
function createRamp(stops, colors, highlightLimit = 1) {
	if (colors.length !== stops.length) throw new Error("Invalid tonal palette");
	const ramp = new Uint8ClampedArray(256 * 3);
	const rgb = colors.map((hex) => hex.slice(1).match(/../g).map((n) => parseInt(n, 16)));
	for (let i = 1; i < stops.length; i++) {
		for (let shade = stops[i - 1]; shade <= stops[i]; shade++) {
			const t = (shade - stops[i - 1]) / (stops[i] - stops[i - 1]);
			for (let c = 0; c < 3; c++) {
				ramp[shade * 3 + c] = rgb[i - 1][c] * (1 - t) + rgb[i][c] * t;
			}
		}
	}
	// Near-white materials may have only a few values above the midtone.
	// Limit their contrast so compression noise doesn't become bright speckles.
	if (highlightLimit < 1) {
		const mid = stops[3] * 3;
		for (let i = mid + 3; i < ramp.length; i++) {
			const base = ramp[mid + i % 3];
			ramp[i] = base + (ramp[i] - base) * highlightLimit;
		}
	}
	return ramp;
}

function applyMask(pixels, source, mask, ramp) {
	for (let i = 0; i < pixels.length; i += 4) {
		if (!mask[i + 3] || !pixels[i + 3]) continue;
		// At the silhouette the base already carries the edge transparency.
		const coverage = Math.min(1, mask[i + 3] / pixels[i + 3]);
		// Read lightness from the lossless plate, even where an earlier layer
		// painted eyes or a different material underneath this one.
		const r = source[i];
		const g = source[i + 1];
		const b = source[i + 2];
		const shade = Math.round((Math.min(r, g, b) + Math.max(r, g, b)) / 2) * 3;
		for (let c = 0; c < 3; c++) {
			pixels[i + c] += (ramp[shade + c] - pixels[i + c]) * coverage;
		}
	}
}

module.exports = {createRamp, applyMask};
