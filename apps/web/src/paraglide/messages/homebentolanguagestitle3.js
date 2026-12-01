/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Homebentolanguagestitle3Inputs */



/**
* | output |
* | --- |
* | "{count} languages" |
*
* @param {Homebentolanguagestitle3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentolanguagestitle3 = /** @type {((inputs: Homebentolanguagestitle3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentolanguagestitle3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((i, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ (`${i?.count} lenguajes`)
	if (locale === "zh") return /** @type {LocalizedString} */ (`${i?.count} 种语言`)
	if (locale === "ja") return /** @type {LocalizedString} */ (`${i?.count} の言語`)
	if (locale === "ko") return /** @type {LocalizedString} */ (`${i?.count}개 언어`)
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ (`${i?.count} 種語言`)
	if (locale === "de") return /** @type {LocalizedString} */ (`${i?.count} Sprachen`)
	if (locale === "fr") return /** @type {LocalizedString} */ (`${i?.count} langages`)
	if (locale === "uk") return /** @type {LocalizedString} */ (`${i?.count} мов`)
	return /** @type {LocalizedString} */ (`${i?.count} languages`)
});
export { homebentolanguagestitle3 as "homeBentoLanguagesTitle" }