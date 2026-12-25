import { cpuAffinityMessages } from "../i18n/cpu-affinity.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = cpuAffinityMessages[locale];
  return {
    introduction: m["affinity.rule"],
    steps: [m["affinity.enter"], m["affinity.choose"]],
    exampleInput: "0-3,8,10-11",
    exampleResult: m["affinity.example"],
    limitations: [m["tool.cpu-affinity.hint"], m["affinity.limit"]],
  };
}

export const cpuAffinityGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
