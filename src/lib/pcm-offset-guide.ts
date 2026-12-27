import { pcmMessages } from "../i18n/pcm-offset.ts";
import type { Locale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

export function pcmGuide(locale: Locale): ToolGuide {
  const m = pcmMessages[locale];
  return { introduction: m["tool.pcm-offset.description"], steps: [m["pcm.rule"], m["pcm.offset"]],
    exampleInput: "2 ch · 24 bit · 11 B", exampleResult: m["pcm.example"],
    limitations: [m["tool.pcm-offset.hint"], m["pcm.error"]] };
}
export const pcmCoreGuide = {
  en: pcmGuide("en"), ja: pcmGuide("ja"), "zh-CN": pcmGuide("zh-CN"),
  "zh-TW": pcmGuide("zh-TW"), ko: pcmGuide("ko"),
};
