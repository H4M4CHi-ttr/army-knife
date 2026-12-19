import { iCalendarMessages } from "../i18n/icalendar.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { ICALENDAR_SAMPLE } from "./tools/icalendar-sample.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = iCalendarMessages[locale];
  return {
    introduction: m["tool.icalendar.description"],
    steps: [m["tool.icalendar.hint"], m["icalendar.scope"], m["icalendar.export"]],
    exampleInput: ICALENDAR_SAMPLE,
    exampleResult: m["icalendar.example"],
    limitations: [m["icalendar.limits"], m["icalendar.privacy"]],
  };
}

export const iCalendarGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
