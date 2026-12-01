/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homemockdatabase2Inputs */



/**
* | output |
* | --- |
* | "Database" |
*
* @param {Homemockdatabase2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homemockdatabase2 = /** @type {((inputs?: Homemockdatabase2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homemockdatabase2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Base de datos")
	if (locale === "zh") return /** @type {LocalizedString} */ ("数据库")
	if (locale === "ja") return /** @type {LocalizedString} */ ("データベース")
	if (locale === "ko") return /** @type {LocalizedString} */ ("데이터베이스")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("資料庫")
	if (locale === "de") return /** @type {LocalizedString} */ ("Datenbank")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Base de données")
	if (locale === "uk") return /** @type {LocalizedString} */ ("База даних")
	return /** @type {LocalizedString} */ ("Database")
});
export { homemockdatabase2 as "homeMockDatabase" }