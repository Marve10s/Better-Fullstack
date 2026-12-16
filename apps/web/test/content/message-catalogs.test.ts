import { expect, test } from "bun:test";

import english from "../../messages/en.json";
import { LOCALIZED_CONTENT_LOCALES } from "@/lib/i18n/locales";

for (const locale of LOCALIZED_CONTENT_LOCALES) {
  test(`${locale} defines the same UI messages as English`, async () => {
    const catalog = await Bun.file(`${import.meta.dir}/../../messages/${locale}.json`).json();
    expect(Object.keys(catalog).sort()).toEqual(Object.keys(english).sort());
  });
}
