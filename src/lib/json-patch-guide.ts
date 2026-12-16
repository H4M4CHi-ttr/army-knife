import type { ToolGuide } from "./guide-schema.ts";
import type { CoreLocale } from "./locales.ts";
import { jsonPatchMessages } from "../i18n/json-patch.ts";
import {
  JSON_PATCH_EXAMPLE_RESULT,
  JSON_PATCH_SAMPLE,
  JSON_PATCH_TARGET_SAMPLE,
} from "./tools/json-patch-sample.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = jsonPatchMessages[locale];
  return {
    introduction: m["jsonPatch.introduction"],
    steps: [m["tool.json-patch.hint"], m["jsonPatch.scope"]],
    exampleInput: `${m["jsonPatch.target"]}\n${JSON_PATCH_TARGET_SAMPLE}\n\n${m["jsonPatch.patch"]}\n${JSON_PATCH_SAMPLE}`,
    exampleResult: JSON_PATCH_EXAMPLE_RESULT,
    limitations: [m["jsonPatch.rules"], m["jsonPatch.precision"], m["jsonPatch.limits"]],
  };
}

export const jsonPatchGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
