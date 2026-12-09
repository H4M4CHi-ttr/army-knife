import { svgPathMessages } from "../i18n/svg-path.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { svgPathSample } from "./tools/svg-path.ts";

function guide(locale: Locale): ToolGuide {
  const m = svgPathMessages[locale];
  return {
    introduction: m["tool.svg-path.description"],
    steps: [m["tool.svg-path.hint"], m["svgPath.inspect"]],
    exampleInput: svgPathSample,
    exampleResult: m["svgPath.example"],
    limitations: [m["svgPath.limits"], m["svgPath.precision"], m["svgPath.privacy"]],
  };
}

export const svgPathGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<Locale, ToolGuide>;
