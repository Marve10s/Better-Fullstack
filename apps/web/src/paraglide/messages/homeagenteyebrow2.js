/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeagenteyebrow2Inputs */



/**
* | output |
* | --- |
* | "Open source · MIT license" |
*
* @param {Homeagenteyebrow2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeagenteyebrow2 = /** @type {((inputs?: Homeagenteyebrow2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeagenteyebrow2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Código abierto · Licencia MIT")
	if (locale === "zh") return /** @type {LocalizedString} */ ("开源 · MIT 许可证")
	if (locale === "ja") return /** @type {LocalizedString} */ ("オープンソース · MIT ライセンス")
	if (locale === "ko") return /** @type {LocalizedString} */ ("오픈 소스 · MIT 라이선스")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("開源 · MIT 授權")
	if (locale === "de") return /** @type {LocalizedString} */ ("Open Source · MIT-Lizenz")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Open source · Licence MIT")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Відкритий код · Ліцензія MIT")
	return /** @type {LocalizedString} */ ("Open source · MIT license")
});
export { homeagenteyebrow2 as "homeAgentEyebrow" }