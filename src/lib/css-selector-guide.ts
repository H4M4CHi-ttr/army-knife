import { cssSelectorMessages } from "../i18n/css-selector.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { CSS_SELECTOR_SAMPLE } from "./tools/css-selector-input.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = cssSelectorMessages[locale];
  return {
    introduction: m["cssSelector.guide"],
    steps: [m["cssSelector.narrow"], m["cssSelector.inspect"]],
    exampleInput: CSS_SELECTOR_SAMPLE.selector + "\n\n" + CSS_SELECTOR_SAMPLE.html,
    exampleResult: m["cssSelector.example"],
    limitations: [m["cssSelector.scope"], m["cssSelector.privacy"]],
  };
}

export const cssSelectorGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
