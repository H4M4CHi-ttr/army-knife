import { gitStatusMessages } from "../i18n/git-status.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { GIT_STATUS_SAMPLE } from "./tools/git-status.ts";

function guide(locale: Locale): ToolGuide {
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
} satisfies Record<Locale, ToolGuide>;
