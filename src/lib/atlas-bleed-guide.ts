import type { Locale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { atlasMessages } from "../i18n/atlas-bleed.ts";

export function atlasGuide(locale: Locale): ToolGuide {
  const m = atlasMessages[locale];
  return {
    introduction: m["tool.atlas-bleed.description"],
    steps: [m["atlas.step"], m["atlas.read"]],
    exampleInput: "64×64 / (19,16,16,16) / N=2 / 4,4,4,4 px",
    exampleResult: m["atlas.example"],
    limitations: [m["tool.atlas-bleed.hint"], m["atlas.paddingHint"], m["atlas.limits"], m["atlas.error"]],
  };
}
export const atlasCoreGuide = { ja: atlasGuide("ja"), en: atlasGuide("en"), "zh-CN": atlasGuide("zh-CN"), "zh-TW": atlasGuide("zh-TW"), ko: atlasGuide("ko") };
