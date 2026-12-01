/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentomcptitle3Inputs */



/**
* | output |
* | --- |
* | "MCP server" |
*
* @param {Homebentomcptitle3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentomcptitle3 = /** @type {((inputs?: Homebentomcptitle3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentomcptitle3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Servidor MCP")
	if (locale === "zh") return /** @type {LocalizedString} */ ("MCP 服务器")
	if (locale === "ja") return /** @type {LocalizedString} */ ("MCP サーバー")
	if (locale === "ko") return /** @type {LocalizedString} */ ("MCP 서버")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("MCP 伺服器")
	if (locale === "de") return /** @type {LocalizedString} */ ("MCP-Server")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Serveur MCP")
	if (locale === "uk") return /** @type {LocalizedString} */ ("MCP-сервер")
	return /** @type {LocalizedString} */ ("MCP server")
});
export { homebentomcptitle3 as "homeBentoMcpTitle" }