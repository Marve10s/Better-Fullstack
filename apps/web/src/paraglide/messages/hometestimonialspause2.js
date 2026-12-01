/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Hometestimonialspause2Inputs */



/**
* | output |
* | --- |
* | "Pause testimonials" |
*
* @param {Hometestimonialspause2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const hometestimonialspause2 = /** @type {((inputs?: Hometestimonialspause2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Hometestimonialspause2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Pausar testimonios")
	if (locale === "zh") return /** @type {LocalizedString} */ ("暂停评论滚动")
	if (locale === "ja") return /** @type {LocalizedString} */ ("レビューを一時停止")
	if (locale === "ko") return /** @type {LocalizedString} */ ("후기 일시정지")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("暫停留言捲動")
	if (locale === "de") return /** @type {LocalizedString} */ ("Bewertungen anhalten")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Mettre les témoignages en pause")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Призупинити відгуки")
	return /** @type {LocalizedString} */ ("Pause testimonials")
});
export { hometestimonialspause2 as "homeTestimonialsPause" }