import { a1RangeMessages } from "../i18n/a1-range.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = a1RangeMessages[locale];
  return {
    introduction: m["gridRef.rule"],
    steps: [m["gridRef.enter"], m["gridRef.choose"]],
    exampleInput: "B2:D5",
    exampleResult: m["gridRef.example"],
    limitations: [m["tool.a1-range.hint"], m["gridRef.limit"]],
  };
}

export const a1RangeGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
