export function calculateVariations(n: number): number {
	return n * n - n;
}

export function getRandomInt(maxExclusive: number): number {
	return Math.floor(maxExclusive * Math.random());
}

export function getRandomIntUnique(maxExclusive: number, restricted: number | number[]): number {
	const restrictedList = typeof restricted === "number" ? [restricted] : restricted;
	let newRandomInt = restrictedList[0];
	while (restrictedList.includes(newRandomInt)) {
		newRandomInt = getRandomInt(maxExclusive);
	}
	return newRandomInt;
}

export function mod(x: number, m: number): number {
	return ((x % m) + m) % m;
}

/** Keeps `value` between `min` and `max`. If `max` is below `min`, the result is `min`. */
export function clamp(value: number, min: number, max: number): number {
	return Math.max(min, Math.min(value, max));
}

export function degToRad(degrees: number): number {
	return (degrees * Math.PI) / 180;
}
