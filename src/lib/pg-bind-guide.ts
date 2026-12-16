import { pgBindMessages } from "../i18n/pg-bind.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { PG_BIND_SAMPLE } from "./tools/pg-bind.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = pgBindMessages[locale];
  return {
    introduction: m["tool.pg-bind.description"],
    steps: [m["pgBind.guidePaste"], m["tool.pg-bind.hint"]],
    exampleInput: PG_BIND_SAMPLE,
    exampleResult: m["pgBind.example"],
    limitations: [m["pgBind.scope"], m["pgBind.limits"], m["pgBind.privacy"]],
  };
}

export const pgBindGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
