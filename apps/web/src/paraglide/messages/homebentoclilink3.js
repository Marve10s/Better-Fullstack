/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentoclilink3Inputs */



/**
* | output |
* | --- |
* | "Read the CLI docs" |
*
* @param {Homebentoclilink3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentoclilink3 = /** @type {((inputs?: Homebentoclilink3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentoclilink3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Leer la documentación de la CLI")
	if (locale === "zh") return /** @type {LocalizedString} */ ("阅读 CLI 文档")
	if (locale === "ja") return /** @type {LocalizedString} */ ("CLI ドキュメントを読む")
	if (locale === "ko") return /** @type {LocalizedString} */ ("CLI 문서 읽기")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("閱讀 CLI 文件")
	if (locale === "de") return /** @type {LocalizedString} */ ("CLI-Doku lesen")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Lire la doc de la CLI")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Документація CLI")
	return /** @type {LocalizedString} */ ("Read the CLI docs")
});
export { homebentoclilink3 as "homeBentoCliLink" }