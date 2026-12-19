import { gitMailmapMessages, MAILMAP_COMMAND } from "../i18n/git-mailmap.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { MAILMAP_SAMPLE } from "./tools/git-mailmap.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = gitMailmapMessages[locale];
  return {
    introduction: m["mailmap.intro"],
    steps: [m["mailmap.rulesHint"], m["mailmap.contactsHint"].replace("{command}", MAILMAP_COMMAND), m["mailmap.copy"]],
    exampleInput: [m["mailmap.rules"], MAILMAP_SAMPLE.rules, "", m["mailmap.contacts"], MAILMAP_SAMPLE.contacts].join("\n"),
    exampleResult: m["mailmap.example"],
    limitations: [m["tool.git-mailmap.hint"], m["mailmap.limit"], m["mailmap.scope"]],
  };
}

export const gitMailmapGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
