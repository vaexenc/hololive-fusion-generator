import {getFullNameStringById} from "./name.ts";
import {talentIds} from "./selection.ts";

/** NFKC turns the full-width letters of Japanese keyboards into ASCII. */
function splitWords(text: string): string[] {
	return text.normalize("NFKC").toLowerCase().replace(/['’]/g, "").split(/\s+/).filter(Boolean);
}

// The ids add spellings the names lack, such as "laplus" and "bae".
const entries = talentIds.map((id) => ({id, words: splitWords(`${getFullNameStringById(id)} ${id}`)}));

/**
 * The enabled talents whose name contains every word of `query`, in any order. Those with names starting with the
 * words come first, so that "ame" finds Amelia before Ayame. An empty query finds everyone, in dropdown order.
 */
export function searchTalents(query: string): string[] {
	const terms = splitWords(query);
	const starting = entries.filter(({words}) => terms.every((term) => words.some((word) => word.startsWith(term))));
	const containing = entries.filter(({words}) => terms.every((term) => words.some((word) => word.includes(term))));
	return [...new Set([...starting, ...containing])].map(({id}) => id);
}
