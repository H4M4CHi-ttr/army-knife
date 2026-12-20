import { httpVaryMessages } from "../i18n/http-vary.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { HTTP_VARY_SAMPLE } from "./tools/http-vary-sample.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = httpVaryMessages[locale];
  return {
    introduction: m["tool.http-vary.description"],
    steps: [m["tool.http-vary.hint"], m["httpVary.varyHelp"], m["httpVary.requestHelp"]],
    exampleInput: Object.entries(HTTP_VARY_SAMPLE)
      .map(([key, value]) => m[`httpVary.input.${key as keyof typeof HTTP_VARY_SAMPLE}`] + "\n" + value)
      .join("\n\n"),
    exampleResult: m["httpVary.example"],
    limitations: [m["httpVary.scope"], m["httpVary.privacy"]],
  };
}

export const httpVaryGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
