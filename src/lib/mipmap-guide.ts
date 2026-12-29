import type { Locale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { mipMessages } from "../i18n/mipmap.ts";

export function mipGuide(locale: Locale): ToolGuide {
  const m = mipMessages[locale];
  return { introduction: m["tool.mipmap.description"], steps: [m["mip.configure"], m["mip.read"]], exampleInput: "12 × 8 px · BC1",
    exampleResult: m["mip.example"], limitations: [m["tool.mipmap.hint"], m["mip.error"]] };
}
export const mipCoreGuide = { ja: mipGuide("ja"), en: mipGuide("en"), "zh-CN": mipGuide("zh-CN"), "zh-TW": mipGuide("zh-TW"), ko: mipGuide("ko") };
