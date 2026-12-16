import { pgSequenceMessages } from "../i18n/pg-sequence.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { PG_SEQUENCE_SAMPLE } from "./tools/pg-sequence.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = pgSequenceMessages[locale];
  return {
    introduction: m["pgSequence.guideIntro"],
    steps: [m["pgSequence.guidePaste"], m["pgSequence.order"]],
    exampleInput: PG_SEQUENCE_SAMPLE,
    exampleResult: m["pgSequence.example"],
    limitations: [m["tool.pg-sequence.hint"], m["pgSequence.privacy"], m["pgSequence.limits"]],
  };
}

export const pgSequenceGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
