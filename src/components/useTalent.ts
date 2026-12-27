import {useSyncExternalStore} from "react";
import type {TalentId} from "../data/talents.ts";
import {getTalentById, subscribeToTalents, type Talent} from "../lib/talent.ts";

/** A talent's data, which the component follows if it is replaced. */
export function useTalent(id: TalentId): Talent {
	return useSyncExternalStore(subscribeToTalents, () => getTalentById(id));
}
