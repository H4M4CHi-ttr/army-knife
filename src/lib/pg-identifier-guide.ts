import { pgIdentifierMessages } from "../i18n/pg-identifier.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { PG_IDENTIFIER_SAMPLE } from "./tools/pg-identifier-sample.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = pgIdentifierMessages[locale];
  return {
    introduction: m["pgIdentifier.guide"],
    steps: [m["tool.pg-identifier.hint"], m["pgIdentifier.preserveHelp"], m["pgIdentifier.foldHelp"]],
    exampleInput: PG_IDENTIFIER_SAMPLE,
    exampleResult: m["pgIdentifier.example"],
    limitations: [m["pgIdentifier.scope"], m["pgIdentifier.limits"], m["pgIdentifier.display"], m["pgIdentifier.privacy"]],
  };
}

export const pgIdentifierGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
