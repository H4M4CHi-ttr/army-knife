import { pgIdentifierMessages } from "../i18n/pg-identifier.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { PG_IDENTIFIER_SAMPLE } from "./tools/pg-identifier-sample.ts";

function guide(locale: Locale): ToolGuide {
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
} satisfies Record<Locale, ToolGuide>;
