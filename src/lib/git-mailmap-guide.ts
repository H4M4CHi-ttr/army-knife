import { gitMailmapMessages, MAILMAP_COMMAND } from "../i18n/git-mailmap.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { MAILMAP_SAMPLE } from "./tools/git-mailmap.ts";

function guide(locale: Locale): ToolGuide {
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
} satisfies Record<Locale, ToolGuide>;
