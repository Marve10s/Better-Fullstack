/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homestatsstars2Inputs */



/**
* | output |
* | --- |
* | "Stars" |
*
* @param {Homestatsstars2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homestatsstars2 = /** @type {((inputs?: Homestatsstars2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homestatsstars2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Estrellas")
	if (locale === "zh") return /** @type {LocalizedString} */ ("星标")
	if (locale === "ja") return /** @type {LocalizedString} */ ("スター")
	if (locale === "ko") return /** @type {LocalizedString} */ ("스타")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("星號")
	if (locale === "de") return /** @type {LocalizedString} */ ("Sterne")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Étoiles")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Зірки")
	return /** @type {LocalizedString} */ ("Stars")
});
export { homestatsstars2 as "homeStatsStars" }