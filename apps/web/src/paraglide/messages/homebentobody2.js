/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentobody2Inputs */



/**
* | output |
* | --- |
* | "A visual builder, a CLI and an MCP server, all working from the same stack data." |
*
* @param {Homebentobody2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentobody2 = /** @type {((inputs?: Homebentobody2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentobody2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Un builder visual, una CLI y un servidor MCP, todos con los mismos datos del stack.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("可视化构建器、CLI 和 MCP 服务器，都基于同一份技术栈数据。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("ビジュアルビルダー、CLI、MCP サーバー。すべて同じスタックデータで動きます。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("비주얼 빌더, CLI, MCP 서버가 모두 같은 스택 데이터로 동작합니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("視覺化建構器、CLI 和 MCP 伺服器，都基於同一份技術堆疊資料。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Ein visueller Builder, eine CLI und ein MCP-Server, alle mit denselben Stack-Daten.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Un builder visuel, une CLI et un serveur MCP, tous basés sur les mêmes données de stack.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Візуальний конструктор, CLI та MCP-сервер, що працюють з однаковими даними стеку.")
	return /** @type {LocalizedString} */ ("A visual builder, a CLI and an MCP server, all working from the same stack data.")
});
export { homebentobody2 as "homeBentoBody" }