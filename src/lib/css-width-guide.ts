import { cssWidthMessages } from "../i18n/css-width.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = cssWidthMessages[locale];
  return {
    introduction: m["widthCalc.conflict"],
    steps: [m["widthCalc.format"], m["widthCalc.edges"], m["widthCalc.compare"]],
    exampleInput: "width: 400px; min-width: 320px; max-width: 280px; padding: 16px; border: 2px solid;",
    exampleResult: m["widthCalc.example"],
    limitations: [m["tool.css-width.hint"], m["widthCalc.floor"]],
  };
}

export const cssWidthGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
