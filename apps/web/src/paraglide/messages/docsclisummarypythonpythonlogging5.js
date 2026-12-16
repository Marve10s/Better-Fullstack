/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Docsclisummarypythonpythonlogging5Inputs */



/**
* | output |
* | --- |
* | "Python logging library." |
*
* @param {Docsclisummarypythonpythonlogging5Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const docsclisummarypythonpythonlogging5 = /** @type {((inputs?: Docsclisummarypythonpythonlogging5Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Docsclisummarypythonpythonlogging5Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Biblioteca de registro de eventos para Python.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("Python 日志库。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("Python のロギングライブラリ。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("Python 로깅 라이브러리.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("Python 日誌函式庫。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Protokollierungsbibliothek für Python.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Bibliothèque de journalisation pour Python.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Бібліотека журналювання для Python.")
	return /** @type {LocalizedString} */ ("Python logging library.")
});
export { docsclisummarypythonpythonlogging5 as "docsCliSummaryPythonPythonLogging" }