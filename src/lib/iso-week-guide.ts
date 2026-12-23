import { isoWeekMessages } from "../i18n/iso-week.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = isoWeekMessages[locale];
  return {
    introduction: m["week.rule"],
    steps: [m["week.enter"], m["week.choose"]],
    exampleInput: "2021-01-01",
    exampleResult: m["week.example"],
    limitations: [m["tool.iso-week.hint"], m["week.limit"]],
  };
}

export const isoWeekGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
