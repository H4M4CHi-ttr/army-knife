import type { ToolGuide } from "./guide-schema.ts";
import type { CoreLocale } from "./locales.ts";
import { chromeTraceMessages } from "../i18n/chrome-trace.ts";
import { CHROME_TRACE_SAMPLE } from "./tools/chrome-trace-sample.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = chromeTraceMessages[locale];
  return {
    introduction: m["chromeTrace.introduction"],
    steps: [m["tool.chrome-trace.hint"], m["chromeTrace.apply"]],
    exampleInput: CHROME_TRACE_SAMPLE,
    exampleResult: m["chromeTrace.example"],
    limitations: [m["chromeTrace.limits"], m["chromeTrace.scope"]],
  };
}

export const chromeTraceGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
