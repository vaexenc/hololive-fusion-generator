const getNumber = (fileName: string) => Number(fileName.match(/\d+/)![0]);

/**
 * The file names of the backgrounds in static/images/backgrounds/, such as bg12.webp. They are in the order of their
 * numbers, as visitors have the index of their background saved.
 */
export const backgroundImages = Object.keys(import.meta.glob("/static/images/backgrounds/*"))
	.map((path) => path.slice(path.lastIndexOf("/") + 1))
	.filter((fileName) => /^bg\d+\.(jpg|png|webp)$/.test(fileName))
	.sort((a, b) => getNumber(a) - getNumber(b));
