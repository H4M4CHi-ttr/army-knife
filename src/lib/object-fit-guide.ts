import { objectFitMessages } from "../i18n/object-fit.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { sample } from "./tools/object-fit.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = objectFitMessages[locale];
  const { width, height, boxWidth, boxHeight } = sample;
  return {
    introduction: m["objectFit.intro"],
    steps: [m["objectFit.enter"], m["objectFit.set"], m["objectFit.check"]],
    exampleInput: width + " × " + height + " → " + boxWidth + " × " + boxHeight + " · cover · 50% 50%",
    exampleResult: m["objectFit.example"],
    limitations: [m["objectFit.scope"], m["tool.object-fit.hint"]],
  };
}

export const objectFitGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
