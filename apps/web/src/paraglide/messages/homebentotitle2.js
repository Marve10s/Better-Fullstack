/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentotitle2Inputs */



/**
* | output |
* | --- |
* | "Everything you need to start a project" |
*
* @param {Homebentotitle2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentotitle2 = /** @type {((inputs?: Homebentotitle2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentotitle2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Todo lo que necesitas para empezar un proyecto")
	if (locale === "zh") return /** @type {LocalizedString} */ ("开始一个项目所需的一切")
	if (locale === "ja") return /** @type {LocalizedString} */ ("プロジェクトを始めるのに必要なものすべて")
	if (locale === "ko") return /** @type {LocalizedString} */ ("프로젝트를 시작하는 데 필요한 모든 것")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("開始一個專案所需的一切")
	if (locale === "de") return /** @type {LocalizedString} */ ("Alles, was du für ein neues Projekt brauchst")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Tout ce qu'il faut pour lancer un projet")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Усе, що потрібно для старту проєкту")
	return /** @type {LocalizedString} */ ("Everything you need to start a project")
});
export { homebentotitle2 as "homeBentoTitle" }