import { dibMessages } from "../i18n/dib-stride.ts";
import type { Locale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

export function dibGuide(locale: Locale): ToolGuide {
  const m = dibMessages[locale];
  return { introduction: m["tool.dib-stride.description"], steps: [m["dib.rule"], m["dib.read"]],
    exampleInput: "5 × 3 px · 4 bpp", exampleResult: m["dib.example"],
    limitations: [m["tool.dib-stride.hint"], m["dib.error"]] };
}
export const dibCoreGuide = {
  en: dibGuide("en"), ja: dibGuide("ja"), "zh-CN": dibGuide("zh-CN"),
  "zh-TW": dibGuide("zh-TW"), ko: dibGuide("ko"),
};
