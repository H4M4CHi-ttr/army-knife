import { stackingContextMessages } from "../i18n/stacking-context.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = stackingContextMessages[locale];
  return {
    introduction: m["stack.group"],
    steps: [m["stack.tree"], m["stack.format"], m["stack.toggle"]],
    exampleInput: "A: 0, B: 999, C: 1",
    exampleResult: m["stack.example"],
    limitations: [m["tool.stacking-context.hint"]],
  };
}

export const stackingContextGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
