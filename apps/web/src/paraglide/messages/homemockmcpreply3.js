/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Homemockmcpreply3Inputs */



/**
* | output |
* | --- |
* | "Created my-saas with TanStack Start, Hono, Drizzle, Better Auth and Stripe." |
*
* @param {Homemockmcpreply3Inputs} inputs
* @param {{ locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }} options
* @returns {LocalizedString}
*/
const homemockmcpreply3 = /** @type {((inputs?: Homemockmcpreply3Inputs, options?: { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Homemockmcpreply3Inputs, { locale?: "en" | "es" | "zh" | "ja" | "ko" | "zh-Hant" | "de" | "fr" | "uk" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return /** @type {LocalizedString} */ ("Creé my-saas con TanStack Start, Hono, Drizzle, Better Auth y Stripe.")
	if (locale === "zh") return /** @type {LocalizedString} */ ("已使用 TanStack Start、Hono、Drizzle、Better Auth 和 Stripe 创建 my-saas。")
	if (locale === "ja") return /** @type {LocalizedString} */ ("TanStack Start、Hono、Drizzle、Better Auth、Stripe で my-saas を作成しました。")
	if (locale === "ko") return /** @type {LocalizedString} */ ("TanStack Start, Hono, Drizzle, Better Auth, Stripe로 my-saas를 만들었습니다.")
	if (locale === "zh-Hant") return /** @type {LocalizedString} */ ("已使用 TanStack Start、Hono、Drizzle、Better Auth 與 Stripe 建立 my-saas。")
	if (locale === "de") return /** @type {LocalizedString} */ ("my-saas mit TanStack Start, Hono, Drizzle, Better Auth und Stripe erstellt.")
	if (locale === "fr") return /** @type {LocalizedString} */ ("my-saas créé avec TanStack Start, Hono, Drizzle, Better Auth et Stripe.")
	if (locale === "uk") return /** @type {LocalizedString} */ ("Створено my-saas з TanStack Start, Hono, Drizzle, Better Auth і Stripe.")
	return /** @type {LocalizedString} */ ("Created my-saas with TanStack Start, Hono, Drizzle, Better Auth and Stripe.")
});
export { homemockmcpreply3 as "homeMockMcpReply" }