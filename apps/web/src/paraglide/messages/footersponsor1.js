/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Footersponsor1Inputs */



/**
* | output |
* | --- |
* | "Sponsor" |
*
* @param {Footersponsor1Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const footersponsor1 = /** @type {((inputs?: Footersponsor1Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footersponsor1Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Patrocinar")
	if (locale === "zh") return /** @type {LocalizedString} */ ("赞助")
	if (locale === "ja") return /** @type {LocalizedString} */ ("スポンサー")
	if (locale === "ko") return /** @type {LocalizedString} */ ("후원")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("贊助")
	if (locale === "de") return /** @type {LocalizedString} */ ("Sponsern")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Sponsoriser")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Підтримати")
	return /** @type {LocalizedString} */ ("Sponsor")
});
export { footersponsor1 as "footerSponsor" }