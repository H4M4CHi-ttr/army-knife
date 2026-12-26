import { sectorMessages } from "../i18n/sector-boundary.ts";
import type { Locale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

export function sectorGuide(locale: Locale): ToolGuide {
  const m = sectorMessages[locale];
  return {
    introduction: m["tool.sector-boundary.description"],
    steps: [m["sector.rule"], m["sector.choose"]],
    exampleInput: "512e · LBA 0 · 4096 B · +1536 B",
    exampleResult: m["sector.example"],
    limitations: [m["sector.error"], m["tool.sector-boundary.hint"]],
  };
}

export const sectorCoreGuide = {
  en: sectorGuide("en"), ja: sectorGuide("ja"), "zh-CN": sectorGuide("zh-CN"),
  "zh-TW": sectorGuide("zh-TW"), ko: sectorGuide("ko"),
};
