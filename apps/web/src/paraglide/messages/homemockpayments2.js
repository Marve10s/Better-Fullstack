/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homemockpayments2Inputs */



/**
* | output |
* | --- |
* | "Payments" |
*
* @param {Homemockpayments2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homemockpayments2 = /** @type {((inputs?: Homemockpayments2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homemockpayments2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Pagos")
	if (locale === "zh") return /** @type {LocalizedString} */ ("支付")
	if (locale === "ja") return /** @type {LocalizedString} */ ("決済")
	if (locale === "ko") return /** @type {LocalizedString} */ ("결제")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("付款")
	if (locale === "de") return /** @type {LocalizedString} */ ("Zahlungen")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Paiements")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Платежі")
	return /** @type {LocalizedString} */ ("Payments")
});
export { homemockpayments2 as "homeMockPayments" }