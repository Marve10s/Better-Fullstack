/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebuiltbycontributors3Inputs */



/**
* | output |
* | --- |
* | "Built with the community" |
*
* @param {Homebuiltbycontributors3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebuiltbycontributors3 = /** @type {((inputs?: Homebuiltbycontributors3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebuiltbycontributors3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Construido con la comunidad")
	if (locale === "zh") return /** @type {LocalizedString} */ ("与社区共同打造")
	if (locale === "ja") return /** @type {LocalizedString} */ ("コミュニティと共に開発")
	if (locale === "ko") return /** @type {LocalizedString} */ ("커뮤니티와 함께 만들었습니다")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("與社群共同打造")
	if (locale === "de") return /** @type {LocalizedString} */ ("Gemeinsam mit der Community gebaut")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Construit avec la communauté")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Створено разом зі спільнотою")
	return /** @type {LocalizedString} */ ("Built with the community")
});
export { homebuiltbycontributors3 as "homeBuiltByContributors" }