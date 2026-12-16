/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentolanguagesbody3Inputs */



/**
* | output |
* | --- |
* | "TypeScript, Rust, Python, Go and more, each with its own frameworks." |
*
* @param {Homebentolanguagesbody3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentolanguagesbody3 = /** @type {((inputs?: Homebentolanguagesbody3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentolanguagesbody3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("TypeScript, Rust, Python, Go y más, cada uno con sus propios frameworks.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("TypeScript、Rust、Python、Go 等，每种都有自己的框架。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("TypeScript、Rust、Python、Go など。それぞれに専用のフレームワークがあります。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("TypeScript, Rust, Python, Go 등, 언어마다 전용 프레임워크가 있습니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("TypeScript、Rust、Python、Go 等，每種都有自己的框架。")
	if (locale === "de") return /** @type {LocalizedString} */ ("TypeScript, Rust, Python, Go und mehr, jeweils mit eigenen Frameworks.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("TypeScript, Rust, Python, Go et plus, chacun avec ses propres frameworks.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("TypeScript, Rust, Python, Go та інші, кожна зі своїми фреймворками.")
	return /** @type {LocalizedString} */ ("TypeScript, Rust, Python, Go and more, each with its own frameworks.")
});
export { homebentolanguagesbody3 as "homeBentoLanguagesBody" }