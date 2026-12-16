/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentoclititle3Inputs */



/**
* | output |
* | --- |
* | "CLI" |
*
* @param {Homebentoclititle3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentoclititle3 = /** @type {((inputs?: Homebentoclititle3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentoclititle3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("CLI")
	if (locale === "zh") return /** @type {LocalizedString} */ ("CLI")
	if (locale === "ja") return /** @type {LocalizedString} */ ("CLI")
	if (locale === "ko") return /** @type {LocalizedString} */ ("CLI")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("CLI")
	if (locale === "de") return /** @type {LocalizedString} */ ("CLI")
	if (locale === "fr") return /** @type {LocalizedString} */ ("CLI")
	if (locale === "uk") return /** @type {LocalizedString} */ ("CLI")
	return /** @type {LocalizedString} */ ("CLI")
});
export { homebentoclititle3 as "homeBentoCliTitle" }