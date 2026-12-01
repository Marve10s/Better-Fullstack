/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homemockmcpprompt3Inputs */



/**
* | output |
* | --- |
* | "Make a SaaS starter with auth and Stripe" |
*
* @param {Homemockmcpprompt3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homemockmcpprompt3 = /** @type {((inputs?: Homemockmcpprompt3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homemockmcpprompt3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Crea un starter SaaS con auth y Stripe")
	if (locale === "zh") return /** @type {LocalizedString} */ ("创建一个带认证和 Stripe 的 SaaS 起步项目")
	if (locale === "ja") return /** @type {LocalizedString} */ ("認証と Stripe 付きの SaaS スターターを作って")
	if (locale === "ko") return /** @type {LocalizedString} */ ("인증과 Stripe가 포함된 SaaS 스타터를 만들어 줘")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("建立一個含驗證與 Stripe 的 SaaS 起始專案")
	if (locale === "de") return /** @type {LocalizedString} */ ("Erstelle ein SaaS-Starterprojekt mit Auth und Stripe")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Crée un starter SaaS avec auth et Stripe")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Створи SaaS-стартер з автентифікацією та Stripe")
	return /** @type {LocalizedString} */ ("Make a SaaS starter with auth and Stripe")
});
export { homemockmcpprompt3 as "homeMockMcpPrompt" }