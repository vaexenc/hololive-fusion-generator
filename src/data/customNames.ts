import type {FullName} from "../lib/name.ts";

// Names for specific pairs, keyed "<idA> <idB>" (A first), replacing the generated name.
// test/name.test.ts checks that both ids exist. docs/adding-a-talent.md#names explains the rules.
export const customNames: Record<string, FullName> = {
	"calli kiara": {last: "morinashi", first: "clara"},
	"kiara calli": {last: "takamori", first: "killiope"},
	"ame ina": {last: "wahtson", first: "ame'nis"},
	"ame gura": {last: "watsogawr", first: "amesame"},
	"gura ame": {last: "gawrtson", first: "gurame"},
	"suisei moona": {last: "machinova", first: "suina"},
	"moona suisei": {last: "novamachi", first: "moosei"},
};
