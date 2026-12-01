/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homemockauth2Inputs */



/**
* | output |
* | --- |
* | "Auth" |
*
* @param {Homemockauth2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homemockauth2 = /** @type {((inputs?: Homemockauth2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homemockauth2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Auth")
	if (locale === "zh") return /** @type {LocalizedString} */ ("认证")
	if (locale === "ja") return /** @type {LocalizedString} */ ("認証")
	if (locale === "ko") return /** @type {LocalizedString} */ ("인증")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("驗證")
	if (locale === "de") return /** @type {LocalizedString} */ ("Auth")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Auth")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Автентифікація")
	return /** @type {LocalizedString} */ ("Auth")
});
export { homemockauth2 as "homeMockAuth" }