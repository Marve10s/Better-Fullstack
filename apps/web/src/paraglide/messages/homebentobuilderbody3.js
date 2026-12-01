/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homebentobuilderbody3Inputs */



/**
* | output |
* | --- |
* | "The builder flags parts that don't work together and turns your picks into one command." |
*
* @param {Homebentobuilderbody3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homebentobuilderbody3 = /** @type {((inputs?: Homebentobuilderbody3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homebentobuilderbody3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("El builder marca las partes que no funcionan juntas y convierte tu selección en un comando.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("构建器会标出不兼容的部分，并把你的选择变成一条命令。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("組み合わせられない項目を知らせ、選んだ内容を 1 つのコマンドにします。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("빌더가 함께 쓸 수 없는 항목을 알려 주고 선택을 하나의 명령으로 만들어 줍니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("建構器會標出不相容的部分，並把你的選擇變成一條指令。")
	if (locale === "de") return /** @type {LocalizedString} */ ("Der Builder markiert Teile, die nicht zusammenpassen, und macht aus deiner Auswahl einen Befehl.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("Le builder signale les parties incompatibles et transforme vos choix en une seule commande.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Конструктор позначає несумісні частини й перетворює ваш вибір на одну команду.")
	return /** @type {LocalizedString} */ ("The builder flags parts that don't work together and turns your picks into one command.")
});
export { homebentobuilderbody3 as "homeBentoBuilderBody" }