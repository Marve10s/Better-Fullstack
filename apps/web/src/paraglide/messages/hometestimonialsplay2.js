/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Hometestimonialsplay2Inputs */



/**
* | output |
* | --- |
* | "Play testimonials" |
*
* @param {Hometestimonialsplay2Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const hometestimonialsplay2 = /** @type {((inputs?: Hometestimonialsplay2Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Hometestimonialsplay2Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Reproducir testimonios")
	if (locale === "zh") return /** @type {LocalizedString} */ ("播放评论滚动")
	if (locale === "ja") return /** @type {LocalizedString} */ ("レビューを再生")
	if (locale === "ko") return /** @type {LocalizedString} */ ("후기 재생")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("播放留言捲動")
	if (locale === "de") return /** @type {LocalizedString} */ ("Bewertungen abspielen")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Lire les témoignages")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Відтворити відгуки")
	return /** @type {LocalizedString} */ ("Play testimonials")
});
export { hometestimonialsplay2 as "homeTestimonialsPlay" }