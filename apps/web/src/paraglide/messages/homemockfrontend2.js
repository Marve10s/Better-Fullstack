/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homemockfrontend2Inputs */



/**
* | output |
* | --- |
* | "Frontend" |
*
* @param {Homemockfrontend2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homemockfrontend2 = /** @type {((inputs?: Homemockfrontend2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homemockfrontend2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Frontend")
	if (locale === "zh") return /** @type {LocalizedString} */ ("前端")
	if (locale === "ja") return /** @type {LocalizedString} */ ("フロントエンド")
	if (locale === "ko") return /** @type {LocalizedString} */ ("프론트엔드")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("前端")
	if (locale === "de") return /** @type {LocalizedString} */ ("Frontend")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Frontend")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Фронтенд")
	return /** @type {LocalizedString} */ ("Frontend")
});
export { homemockfrontend2 as "homeMockFrontend" }