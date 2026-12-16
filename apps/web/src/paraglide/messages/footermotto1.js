/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Footermotto1Inputs */



/**
* | output |
* | --- |
* | "Run before you clone" |
*
* @param {Footermotto1Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const footermotto1 = /** @type {((inputs?: Footermotto1Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footermotto1Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Ejecuta antes de clonar")
	if (locale === "zh") return /** @type {LocalizedString} */ ("先运行，再克隆")
	if (locale === "ja") return /** @type {LocalizedString} */ ("クローンする前に動かす")
	if (locale === "ko") return /** @type {LocalizedString} */ ("클론하기 전에 실행하세요")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("先執行，再複製")
	if (locale === "de") return /** @type {LocalizedString} */ ("Ausführen vor dem Klonen")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Lancez avant de cloner")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Запусти до клонування")
	return /** @type {LocalizedString} */ ("Run before you clone")
});
export { footermotto1 as "footerMotto" }