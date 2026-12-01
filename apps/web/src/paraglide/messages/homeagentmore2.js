/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeagentmore2Inputs */



/**
* | output |
* | --- |
* | "More" |
*
* @param {Homeagentmore2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeagentmore2 = /** @type {((inputs?: Homeagentmore2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeagentmore2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Más")
	if (locale === "zh") return /** @type {LocalizedString} */ ("更多")
	if (locale === "ja") return /** @type {LocalizedString} */ ("その他")
	if (locale === "ko") return /** @type {LocalizedString} */ ("더 보기")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("更多")
	if (locale === "de") return /** @type {LocalizedString} */ ("Mehr")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Plus")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Більше")
	return /** @type {LocalizedString} */ ("More")
});
export { homeagentmore2 as "homeAgentMore" }