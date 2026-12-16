/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentomcplink3Inputs */



/**
* | output |
* | --- |
* | "Set up MCP" |
*
* @param {Homebentomcplink3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentomcplink3 = /** @type {((inputs?: Homebentomcplink3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentomcplink3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Configurar MCP")
	if (locale === "zh") return /** @type {LocalizedString} */ ("设置 MCP")
	if (locale === "ja") return /** @type {LocalizedString} */ ("MCP を設定する")
	if (locale === "ko") return /** @type {LocalizedString} */ ("MCP 설정하기")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("設定 MCP")
	if (locale === "de") return /** @type {LocalizedString} */ ("MCP einrichten")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Configurer MCP")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Налаштувати MCP")
	return /** @type {LocalizedString} */ ("Set up MCP")
});
export { homebentomcplink3 as "homeBentoMcpLink" }