import type { Locale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { spriteMessages } from "../i18n/sprite-grid.ts";

export function spriteGuide(locale: Locale): ToolGuide {
  const m = spriteMessages[locale];
  return {
    introduction: m["tool.sprite-grid.description"],
    steps: [m["sprite.step"], m["sprite.read"]],
    exampleInput: "71 × 39 px / 16 × 16 px / margin 2 px / gap 1 px / #5",
    exampleResult: m["sprite.example"],
    limitations: [m["tool.sprite-grid.hint"], m["sprite.error"]],
  };
}
export const spriteCoreGuide = { ja: spriteGuide("ja"), en: spriteGuide("en"), "zh-CN": spriteGuide("zh-CN"), "zh-TW": spriteGuide("zh-TW"), ko: spriteGuide("ko") };
