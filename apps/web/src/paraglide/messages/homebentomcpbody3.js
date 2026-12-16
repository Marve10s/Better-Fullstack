/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentomcpbody3Inputs */



/**
* | output |
* | --- |
* | "Your agent picks a stack, checks it and creates the project." |
*
* @param {Homebentomcpbody3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentomcpbody3 = /** @type {((inputs?: Homebentomcpbody3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentomcpbody3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Tu agente elige un stack, lo revisa y crea el proyecto.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("你的智能体会选择技术栈、检查它并创建项目。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("エージェントがスタックを選び、確認して、プロジェクトを作成します。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("에이전트가 스택을 고르고 확인한 뒤 프로젝트를 만듭니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("你的代理會選擇技術堆疊、檢查它並建立專案。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Dein Agent wählt einen Stack, prüft ihn und erstellt das Projekt.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Votre agent choisit un stack, le vérifie et crée le projet.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Ваш агент обирає стек, перевіряє його й створює проєкт.")
	return /** @type {LocalizedString} */ ("Your agent picks a stack, checks it and creates the project.")
});
export { homebentomcpbody3 as "homeBentoMcpBody" }