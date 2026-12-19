import { svgViewBoxMessages } from "../i18n/svg-viewbox.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = svgViewBoxMessages[locale];
  return {
    introduction: m["tool.svg-viewbox.hint"],
    steps: [m["svgViewBox.numbers"], m["svgViewBox.fit"]],
    exampleInput: 'viewBox="0 0 100 100"\nwidth="240" height="120"\npreserveAspectRatio="xMidYMid meet"',
    exampleResult: m["svgViewBox.example"],
    limitations: [m["svgViewBox.precision"], m["svgViewBox.thin"], m["svgViewBox.privacy"]],
  };
}

export const svgViewBoxGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
