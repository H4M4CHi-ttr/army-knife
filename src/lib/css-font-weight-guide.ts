import { cssFontWeightMessages } from "../i18n/css-font-weight.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { CSS_FONT_WEIGHT_SAMPLE } from "./tools/css-font-weight.ts";

function guide(locale: Locale): ToolGuide {
  const m = cssFontWeightMessages[locale];
  return {
    introduction: m["tool.css-font-weight.description"],
    steps: [m["tool.css-font-weight.hint"], m["cssFontWeight.help.request"], m["cssFontWeight.help.faces"]],
    exampleInput: [
      m["cssFontWeight.input.request"] + "\n" + CSS_FONT_WEIGHT_SAMPLE.request,
      m["cssFontWeight.input.faces"] + "\n" + CSS_FONT_WEIGHT_SAMPLE.faces,
    ].join("\n\n"),
    exampleResult: m["cssFontWeight.example"],
    limitations: [m["cssFontWeight.scope"], m["cssFontWeight.privacy"]],
  };
}

export const cssFontWeightGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<Locale, ToolGuide>;
