/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeboardtitle2Inputs */



/**
* | output |
* | --- |
* | "Every layer of the stack" |
*
* @param {Homeboardtitle2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeboardtitle2 = /** @type {((inputs?: Homeboardtitle2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeboardtitle2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Cada capa del stack")
	if (locale === "zh") return /** @type {LocalizedString} */ ("技术栈的每一层")
	if (locale === "ja") return /** @type {LocalizedString} */ ("スタックのすべてのレイヤー")
	if (locale === "ko") return /** @type {LocalizedString} */ ("스택의 모든 레이어")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("技術堆疊的每一層")
	if (locale === "de") return /** @type {LocalizedString} */ ("Jede Schicht des Stacks")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Chaque couche du stack")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Кожен шар стеку")
	return /** @type {LocalizedString} */ ("Every layer of the stack")
});
export { homeboardtitle2 as "homeBoardTitle" }