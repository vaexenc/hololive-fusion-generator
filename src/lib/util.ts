export function calculateVariations(n: number): number {
	return n * n - n;
}

export function getObjectLength(obj: object): number {
	return Object.keys(obj).length;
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
