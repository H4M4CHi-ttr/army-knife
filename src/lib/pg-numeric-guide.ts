import { pgNumericMessages } from "../i18n/pg-numeric.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { PG_NUMERIC_SAMPLE } from "./tools/pg-numeric.ts";

function guide(locale: Locale): ToolGuide {
  const m = pgNumericMessages[locale];
  const { precision, scale, value } = PG_NUMERIC_SAMPLE;
  return {
    introduction: m["pgNumeric.intro"],
    steps: [m["pgNumeric.enter"], m["pgNumeric.set"], m["pgNumeric.check"]],
    exampleInput: "NUMERIC(" + precision + ", " + scale + ")\n" + value,
    exampleResult: m["pgNumeric.example"],
    limitations: [m["pgNumeric.scope"], m["tool.pg-numeric.hint"]],
  };
}

export const pgNumericGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<Locale, ToolGuide>;
