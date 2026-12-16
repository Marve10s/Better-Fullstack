/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homesponsortitleb3Inputs */



/**
* | output |
* | --- |
* | "Kept that way by sponsors." |
*
* @param {Homesponsortitleb3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homesponsortitleb3 = /** @type {((inputs?: Homesponsortitleb3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homesponsortitleb3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Gracias a los patrocinadores.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("靠赞助者一直保持下去。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("スポンサーのおかげで続いています。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("스폰서 덕분에 계속 유지됩니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("靠贊助者一直維持下去。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Dank Sponsoren bleibt es so.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Et ça reste ainsi grâce aux sponsors.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Завдяки спонсорам так і залишиться.")
	return /** @type {LocalizedString} */ ("Kept that way by sponsors.")
});
export { homesponsortitleb3 as "homeSponsorTitleB" }