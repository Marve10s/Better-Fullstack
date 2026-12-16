/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentobuildertitle3Inputs */



/**
* | output |
* | --- |
* | "Pick every part of the stack" |
*
* @param {Homebentobuildertitle3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentobuildertitle3 = /** @type {((inputs?: Homebentobuildertitle3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentobuildertitle3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Elige cada parte del stack")
	if (locale === "zh") return /** @type {LocalizedString} */ ("选择技术栈的每一部分")
	if (locale === "ja") return /** @type {LocalizedString} */ ("スタックのすべてを選ぶ")
	if (locale === "ko") return /** @type {LocalizedString} */ ("스택의 모든 부분을 고르세요")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("選擇技術堆疊的每一部分")
	if (locale === "de") return /** @type {LocalizedString} */ ("Wähle jeden Teil des Stacks")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Choisissez chaque partie du stack")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Обирайте кожну частину стеку")
	return /** @type {LocalizedString} */ ("Pick every part of the stack")
});
export { homebentobuildertitle3 as "homeBentoBuilderTitle" }