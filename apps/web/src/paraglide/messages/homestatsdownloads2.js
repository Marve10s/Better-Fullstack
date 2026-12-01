/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homestatsdownloads2Inputs */



/**
* | output |
* | --- |
* | "Monthly downloads" |
*
* @param {Homestatsdownloads2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homestatsdownloads2 = /** @type {((inputs?: Homestatsdownloads2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homestatsdownloads2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Descargas al mes")
	if (locale === "zh") return /** @type {LocalizedString} */ ("月下载量")
	if (locale === "ja") return /** @type {LocalizedString} */ ("月間ダウンロード")
	if (locale === "ko") return /** @type {LocalizedString} */ ("월간 다운로드")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("月下載量")
	if (locale === "de") return /** @type {LocalizedString} */ ("Downloads pro Monat")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Téléchargements par mois")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Завантажень за місяць")
	return /** @type {LocalizedString} */ ("Monthly downloads")
});
export { homestatsdownloads2 as "homeStatsDownloads" }