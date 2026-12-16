/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeagenttitle2Inputs */



/**
* | output |
* | --- |
* | "Hand it to your agent" |
*
* @param {Homeagenttitle2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeagenttitle2 = /** @type {((inputs?: Homeagenttitle2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeagenttitle2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Dáselo a tu agente")
	if (locale === "zh") return /** @type {LocalizedString} */ ("交给你的智能体")
	if (locale === "ja") return /** @type {LocalizedString} */ ("エージェントに任せる")
	if (locale === "ko") return /** @type {LocalizedString} */ ("에이전트에게 맡기세요")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("交給你的代理")
	if (locale === "de") return /** @type {LocalizedString} */ ("Gib es deinem Agenten")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Confiez-le à votre agent")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Доручіть це агенту")
	return /** @type {LocalizedString} */ ("Hand it to your agent")
});
export { homeagenttitle2 as "homeAgentTitle" }