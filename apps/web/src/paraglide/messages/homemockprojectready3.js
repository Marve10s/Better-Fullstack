/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ path: NonNullable<unknown> }} Homemockprojectready3Inputs */



/**
* | output |
* | --- |
* | "Project ready in {path}" |
*
* @param {Homemockprojectready3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homemockprojectready3 = /** @type {((inputs: Homemockprojectready3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homemockprojectready3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((i, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ (`Proyecto listo en ${i?.path}`)
	if (locale === "zh") return /** @type {LocalizedString} */ (`项目已就绪：${i?.path}`)
	if (locale === "ja") return /** @type {LocalizedString} */ (`${i?.path} にプロジェクトを作成しました`)
	if (locale === "ko") return /** @type {LocalizedString} */ (`${i?.path}에 프로젝트 준비 완료`)
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ (`專案已就緒：${i?.path}`)
	if (locale === "de") return /** @type {LocalizedString} */ (`Projekt bereit in ${i?.path}`)
	if (locale === "fr") return /** @type {LocalizedString} */ (`Projet prêt dans ${i?.path}`)
	if (locale === "uk") return /** @type {LocalizedString} */ (`Проєкт готовий у ${i?.path}`)
	return /** @type {LocalizedString} */ (`Project ready in ${i?.path}`)
});
export { homemockprojectready3 as "homeMockProjectReady" }