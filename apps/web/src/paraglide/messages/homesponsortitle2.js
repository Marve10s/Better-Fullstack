/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homesponsortitle2Inputs */



/**
* | output |
* | --- |
* | "Free and open source." |
*
* @param {Homesponsortitle2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homesponsortitle2 = /** @type {((inputs?: Homesponsortitle2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homesponsortitle2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Gratis y de código abierto.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("免费且开源。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("無料でオープンソース。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("무료 오픈 소스.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("免費且開源。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Kostenlos und Open Source.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Gratuit et open source.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Безкоштовно й з відкритим кодом.")
	return /** @type {LocalizedString} */ ("Free and open source.")
});
export { homesponsortitle2 as "homeSponsorTitle" }