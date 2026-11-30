/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeclosingtitleb3Inputs */



/**
* | output |
* | --- |
* | "Start your next project today." |
*
* @param {Homeclosingtitleb3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeclosingtitleb3 = /** @type {((inputs?: Homeclosingtitleb3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeclosingtitleb3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Empieza hoy tu próximo proyecto.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("今天就开始你的下一个项目。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("次のプロジェクトを今日始めましょう。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("오늘 다음 프로젝트를 시작하세요.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("今天就開始你的下一個專案。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Starte heute dein nächstes Projekt.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Lancez votre prochain projet aujourd'hui.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Почніть свій наступний проєкт сьогодні.")
	return /** @type {LocalizedString} */ ("Start your next project today.")
});
export { homeclosingtitleb3 as "homeClosingTitleB" }