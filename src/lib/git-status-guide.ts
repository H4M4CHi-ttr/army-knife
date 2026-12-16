import { gitStatusMessages } from "../i18n/git-status.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { GIT_STATUS_SAMPLE } from "./tools/git-status.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = gitStatusMessages[locale];
  return {
    introduction: m["tool.git-status.hint"],
    steps: [m["gitStatus.format"], m["gitStatus.paths"], m["gitStatus.counting"]],
    exampleInput: GIT_STATUS_SAMPLE,
    exampleResult: m["gitStatus.example"],
    limitations: [m["gitStatus.limits"]],
  };
}

export const gitStatusGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
