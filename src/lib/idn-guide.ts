import type { ToolGuide } from "./guide-schema.ts";
import type { CoreLocale } from "./locales.ts";
import { idnMessages } from "../i18n/idn.ts";
import { IDN_SAMPLE } from "./tools/idn.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = idnMessages[locale];
  return {
    introduction: m["tool.idn.description"],
    steps: [m["tool.idn.hint"], m["idn.exportHelp"]],
    exampleInput: IDN_SAMPLE,
    exampleResult: m["idn.exampleResult"],
    limitations: [m["idn.scope"], m["idn.syntax"], m["idn.heuristic"], m["idn.limits"], m["idn.privacy"]],
  };
}
export const idnGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
