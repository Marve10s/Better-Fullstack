/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentolanguageslink3Inputs */



/**
* | output |
* | --- |
* | "Browse templates" |
*
* @param {Homebentolanguageslink3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentolanguageslink3 = /** @type {((inputs?: Homebentolanguageslink3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentolanguageslink3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Ver plantillas")
	if (locale === "zh") return /** @type {LocalizedString} */ ("浏览模板")
	if (locale === "ja") return /** @type {LocalizedString} */ ("テンプレートを見る")
	if (locale === "ko") return /** @type {LocalizedString} */ ("템플릿 보기")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("瀏覽範本")
	if (locale === "de") return /** @type {LocalizedString} */ ("Vorlagen ansehen")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Voir les modèles")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Переглянути шаблони")
	return /** @type {LocalizedString} */ ("Browse templates")
});
export { homebentolanguageslink3 as "homeBentoLanguagesLink" }