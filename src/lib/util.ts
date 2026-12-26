export function calculateVariations(n: number): number {
	return n * n - n;
}

export function getRandomInt(maxExclusive: number): number {
	return Math.floor(maxExclusive * Math.random());
}

/** A random one of `items` that is none of `excluded`, or undefined if none is left. */
export function getRandomExcept<T>(items: readonly T[], excluded: readonly T[]): T | undefined {
	const candidates = items.filter((item) => !excluded.includes(item));
	return candidates[getRandomInt(candidates.length)];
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
