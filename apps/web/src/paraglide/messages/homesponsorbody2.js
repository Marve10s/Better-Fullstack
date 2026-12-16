/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homesponsorbody2Inputs */



/**
* | output |
* | --- |
* | "Sponsoring on GitHub pays for new ecosystems, fixes and docs." |
*
* @param {Homesponsorbody2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homesponsorbody2 = /** @type {((inputs?: Homesponsorbody2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homesponsorbody2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Patrocinar en GitHub financia nuevos ecosistemas, correcciones y documentación.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("在 GitHub 上赞助可以支持新的生态、修复和文档。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("GitHub でのスポンサーは、新しいエコシステム、修正、ドキュメントに使われます。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("GitHub 스폰서십은 새 생태계, 수정, 문서에 쓰입니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("在 GitHub 上贊助可支持新的生態系、修正和文件。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Sponsoring auf GitHub finanziert neue Ökosysteme, Fixes und Doku.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Sponsoriser sur GitHub finance de nouveaux écosystèmes, des correctifs et la doc.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Спонсорство на GitHub фінансує нові екосистеми, виправлення й документацію.")
	return /** @type {LocalizedString} */ ("Sponsoring on GitHub pays for new ecosystems, fixes and docs.")
});
export { homesponsorbody2 as "homeSponsorBody" }