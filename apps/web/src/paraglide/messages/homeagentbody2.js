/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeagentbody2Inputs */



/**
* | output |
* | --- |
* | "Add the MCP server once. Your agent can then plan a stack, check it and create the project." |
*
* @param {Homeagentbody2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeagentbody2 = /** @type {((inputs?: Homeagentbody2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeagentbody2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Añade el servidor MCP una vez. Después tu agente puede planear un stack, revisarlo y crear el proyecto.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("只需添加一次 MCP 服务器，你的智能体就能规划技术栈、检查它并创建项目。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("MCP サーバーを一度追加すれば、エージェントがスタックを計画・確認し、プロジェクトを作成します。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("MCP 서버를 한 번만 추가하면 에이전트가 스택을 계획하고 확인한 뒤 프로젝트를 만듭니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("只要新增一次 MCP 伺服器，你的代理就能規劃技術堆疊、檢查它並建立專案。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Füge den MCP-Server einmal hinzu. Dann plant dein Agent einen Stack, prüft ihn und erstellt das Projekt.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Ajoutez le serveur MCP une fois. Votre agent peut ensuite planifier un stack, le vérifier et créer le projet.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Додайте MCP-сервер один раз. Далі ваш агент спланує стек, перевірить його й створить проєкт.")
	return /** @type {LocalizedString} */ ("Add the MCP server once. Your agent can then plan a stack, check it and create the project.")
});
export { homeagentbody2 as "homeAgentBody" }