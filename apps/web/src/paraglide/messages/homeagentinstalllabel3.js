/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homeagentinstalllabel3Inputs */



/**
* | output |
* | --- |
* | "Install via terminal" |
*
* @param {Homeagentinstalllabel3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homeagentinstalllabel3 = /** @type {((inputs?: Homeagentinstalllabel3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homeagentinstalllabel3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Instalar desde la terminal")
	if (locale === "zh") return /** @type {LocalizedString} */ ("通过终端安装")
	if (locale === "ja") return /** @type {LocalizedString} */ ("ターミナルからインストール")
	if (locale === "ko") return /** @type {LocalizedString} */ ("터미널로 설치")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("透過終端機安裝")
	if (locale === "de") return /** @type {LocalizedString} */ ("Über das Terminal installieren")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Installer depuis le terminal")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Встановити через термінал")
	return /** @type {LocalizedString} */ ("Install via terminal")
});
export { homeagentinstalllabel3 as "homeAgentInstallLabel" }