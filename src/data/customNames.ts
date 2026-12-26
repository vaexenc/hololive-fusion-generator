import type {FullName} from "../lib/name.ts";
import type {TalentId} from "./talents.ts";

export const customNames: Partial<Record<`${TalentId} ${TalentId}`, FullName>> = {
	"calli kiara": {last: "morinashi", first: "clara"},
	"kiara calli": {last: "takamori", first: "killiope"},
	"ame ina": {last: "wahtson", first: "ame'nis"},
	"ame gura": {last: "watsogawr", first: "amesame"},
	"gura ame": {last: "gawrtson", first: "gurame"},
	"suisei moona": {last: "machinova", first: "suina"},
	"moona suisei": {last: "novamachi", first: "moosei"},
	"luna moona": {last: "himenova", first: "loona"},
	"moona luna": {last: "hoshimori", first: "moonanora"},
	"ina luna": {last: "ninomori", first: "inanora"},
	"gura laplus": {last: "Sharknesss", first: "a+", keepCase: true},
	"marine kiara": {last: "hounashi", first: "marinara"},
	"kiara fuwawa": {last: "takagard", first: "kiwawa"},
	"fuwawa mococo": {last: "", first: "FUWAMOCO"},
	"mococo fuwawa": {last: "", first: "MOCOFUWA"},
	"niko gigi": {last: "kogarin", first: "nikogi"},
};
