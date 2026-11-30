/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeagentanyagent3Inputs */



/**
* | output |
* | --- |
* | "Any agent" |
*
* @param {Homeagentanyagent3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeagentanyagent3 = /** @type {((inputs?: Homeagentanyagent3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeagentanyagent3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Cualquier agente")
	if (locale === "zh") return /** @type {LocalizedString} */ ("任意智能体")
	if (locale === "ja") return /** @type {LocalizedString} */ ("すべてのエージェント")
	if (locale === "ko") return /** @type {LocalizedString} */ ("모든 에이전트")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("任何代理")
	if (locale === "de") return /** @type {LocalizedString} */ ("Jeder Agent")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Tout agent")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Будь-який агент")
	return /** @type {LocalizedString} */ ("Any agent")
});
export { homeagentanyagent3 as "homeAgentAnyAgent" }