/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentoclibody3Inputs */



/**
* | output |
* | --- |
* | "Answer a few prompts, or pass flags and skip them." |
*
* @param {Homebentoclibody3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentoclibody3 = /** @type {((inputs?: Homebentoclibody3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentoclibody3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Responde unas preguntas o sáltalas con flags.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("回答几个问题，或用参数直接跳过。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("いくつかの質問に答えるか、フラグで省略できます。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("몇 가지 질문에 답하거나 플래그로 건너뛰세요.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("回答幾個問題，或用參數直接跳過。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Beantworte ein paar Fragen oder überspringe sie mit Flags.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Répondez à quelques questions, ou passez des flags pour les sauter.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Дайте відповідь на кілька запитань або пропустіть їх прапорцями.")
	return /** @type {LocalizedString} */ ("Answer a few prompts, or pass flags and skip them.")
});
export { homebentoclibody3 as "homeBentoCliBody" }