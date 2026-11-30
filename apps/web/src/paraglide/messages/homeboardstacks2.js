/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeboardstacks2Inputs */



/**
* | output |
* | --- |
* | "Possible stacks" |
*
* @param {Homeboardstacks2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeboardstacks2 = /** @type {((inputs?: Homeboardstacks2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeboardstacks2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Stacks posibles")
	if (locale === "zh") return /** @type {LocalizedString} */ ("可能的技术栈")
	if (locale === "ja") return /** @type {LocalizedString} */ ("可能なスタック")
	if (locale === "ko") return /** @type {LocalizedString} */ ("가능한 스택")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("可能的技術堆疊")
	if (locale === "de") return /** @type {LocalizedString} */ ("Mögliche Stacks")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Stacks possibles")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Можливі стеки")
	return /** @type {LocalizedString} */ ("Possible stacks")
});
export { homeboardstacks2 as "homeBoardStacks" }