const talents = require("../json/talents.json");
const util = require("./util");

function getTalentById(id) {
	const talent = talents[id];
	if (!talent) throw new Error("talent not found");
	return talent;
}

function getTalentCountAll() {
	return util.getObjectLength(talents);
}

function getTalentIdsEnabled() {
	return Object.entries(talents)
		.filter((e) => e[1].enabled)
		.map((e) => e[0]);
}

function getTalentCountEnabled() {
	return getTalentIdsEnabled().length;
}

function calculateTalentVariationsEnabled() {
	return util.calculateVariations(getTalentCountEnabled());
}

function calculateTalentVariationsAll() {
	return util.calculateVariations(getTalentCountAll());
}

function getTalentIdsAll() {
	return Object.keys(talents);
}

function getTalentImageUrl(id, layer) {
	return `images/talents/${id}/${layer}.webp`;
}

module.exports = {
	calculateTalentVariationsAll,
	calculateTalentVariationsEnabled,
	getTalentById,
	getTalentCountAll,
	getTalentCountEnabled,
	getTalentIdsAll,
	getTalentIdsEnabled,
	getTalentImageUrl
};
