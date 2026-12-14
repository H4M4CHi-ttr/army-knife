/** Public language tags also form stable, case-sensitive URL segments. */
export const LOCALES = ["ja", "en", "zh-CN", "zh-TW", "ko"] as const;
export type Locale = (typeof LOCALES)[number];

export const LANGUAGE_NAMES: Record<Locale, string> = {
  ja: "日本語",
  en: "English",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  ko: "한국어",
};
