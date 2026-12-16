/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homestatsoptions2Inputs */



/**
* | output |
* | --- |
* | "Options" |
*
* @param {Homestatsoptions2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homestatsoptions2 = /** @type {((inputs?: Homestatsoptions2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homestatsoptions2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Opciones")
	if (locale === "zh") return /** @type {LocalizedString} */ ("选项")
	if (locale === "ja") return /** @type {LocalizedString} */ ("オプション")
	if (locale === "ko") return /** @type {LocalizedString} */ ("옵션")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("選項")
	if (locale === "de") return /** @type {LocalizedString} */ ("Optionen")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Options")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Опції")
	return /** @type {LocalizedString} */ ("Options")
});
export { homestatsoptions2 as "homeStatsOptions" }