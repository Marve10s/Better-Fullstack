/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homestatsmergedprs3Inputs */



/**
* | output |
* | --- |
* | "Merged PRs" |
*
* @param {Homestatsmergedprs3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homestatsmergedprs3 = /** @type {((inputs?: Homestatsmergedprs3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homestatsmergedprs3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("PRs fusionados")
	if (locale === "zh") return /** @type {LocalizedString} */ ("已合并 PR")
	if (locale === "ja") return /** @type {LocalizedString} */ ("マージ済み PR")
	if (locale === "ko") return /** @type {LocalizedString} */ ("병합된 PR")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("已合併 PR")
	if (locale === "de") return /** @type {LocalizedString} */ ("Gemergte PRs")
	if (locale === "fr") return /** @type {LocalizedString} */ ("PR fusionnées")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Злиті PR")
	return /** @type {LocalizedString} */ ("Merged PRs")
});
export { homestatsmergedprs3 as "homeStatsMergedPrs" }