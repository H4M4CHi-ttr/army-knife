import { pgNumericMessages } from "../i18n/pg-numeric.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { PG_NUMERIC_SAMPLE } from "./tools/pg-numeric.ts";

function guide(locale: CoreLocale): ToolGuide {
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
} satisfies Record<CoreLocale, ToolGuide>;
