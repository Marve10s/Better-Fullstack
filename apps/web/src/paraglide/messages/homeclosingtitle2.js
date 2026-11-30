/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeclosingtitle2Inputs */



/**
* | output |
* | --- |
* | "Built for humans and agents." |
*
* @param {Homeclosingtitle2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeclosingtitle2 = /** @type {((inputs?: Homeclosingtitle2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeclosingtitle2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Hecho para personas y agentes.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("为人和智能体而建。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("人とエージェントのために。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("사람과 에이전트를 위해 만들었습니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("為人與代理而打造。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Gebaut für Menschen und Agenten.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Conçu pour les humains et les agents.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Створено для людей і агентів.")
	return /** @type {LocalizedString} */ ("Built for humans and agents.")
});
export { homeclosingtitle2 as "homeClosingTitle" }