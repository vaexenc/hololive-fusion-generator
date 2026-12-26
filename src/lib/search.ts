import type {TalentId} from "../data/talents.ts";
import {getFullNameStringById} from "./name.ts";
import {talentIds} from "./selection.ts";

/** NFKC turns the full-width letters of Japanese keyboards into ASCII. */
function splitWords(text: string): string[] {
	return text.normalize("NFKC").toLowerCase().replace(/['’]/g, "").split(/\s+/).filter(Boolean);
}

// The ids add spellings the names lack, such as "laplus" and "bae".
const entries = talentIds.map((id) => ({id, words: splitWords(`${getFullNameStringById(id)} ${id}`)}));

interface Typos {
	/** Between the term and the start of the word, as the rest may not be typed yet. */
	toStart: number;
	/** Between the term and the whole word. */
	toWhole: number;
}

/** Counts the wrong, missing, extra and swapped letters in `term` compared to `word`. */
function countTypos(term: string, word: string): Typos {
	// counts[i][j] compares the first i letters of the term with the first j letters of the word.
	const counts = [Array.from({length: word.length + 1}, (_, j) => j)];
	for (let i = 1; i <= term.length; i++) {
		counts[i] = [i];
		for (let j = 1; j <= word.length; j++) {
			const wrong = term[i - 1] === word[j - 1] ? 0 : 1;
			counts[i][j] = Math.min(counts[i - 1][j - 1] + wrong, counts[i - 1][j] + 1, counts[i][j - 1] + 1);
			const isSwapped = i > 1 && j > 1 && term[i - 1] === word[j - 2] && term[i - 2] === word[j - 1];
			if (isSwapped) counts[i][j] = Math.min(counts[i][j], counts[i - 2][j - 2] + 1);
		}
	}
	const toWhole = counts[term.length][word.length];
	return {toStart: word.includes(term) ? 0 : Math.min(...counts[term.length]), toWhole};
}

function compareTypos(a: Typos, b: Typos): number {
	return a.toStart - b.toStart || a.toWhole - b.toWhole;
}

function getMaxTypos(term: string): number {
	if (term.length < 3) return 0;
	return term.length < 6 ? 1 : 2;
}

/** The talents whose name contains every term with the fewest typos, if those are few enough. */
function searchWithTypos(terms: string[]): TalentId[] {
	const matches = entries
		.flatMap(({id, words}) => {
			const total: Typos = {toStart: 0, toWhole: 0};
			for (const term of terms) {
				const [closest] = words.map((word) => countTypos(term, word)).sort(compareTypos);
				if (closest.toStart > getMaxTypos(term)) return [];
				total.toStart += closest.toStart;
				total.toWhole += closest.toWhole;
			}
			return [{id, ...total}];
		})
		.sort(compareTypos);
	return matches.filter(({toStart}) => toStart === matches[0].toStart).map(({id}) => id);
}

/**
 * The enabled talents whose name contains every word of `query`, in any order. Those with names starting with the
 * words come first, so that "ame" finds Amelia before Ayame. If no name matches, the closest ones with a few typos
 * allowed. An empty query finds everyone, in dropdown order.
 */
export function searchTalents(query: string): TalentId[] {
	const terms = splitWords(query);
	const starting = entries.filter(({words}) => terms.every((term) => words.some((word) => word.startsWith(term))));
	const containing = entries.filter(({words}) => terms.every((term) => words.some((word) => word.includes(term))));
	if (containing.length === 0) return searchWithTypos(terms);
	return [...new Set([...starting, ...containing])].map(({id}) => id);
}
