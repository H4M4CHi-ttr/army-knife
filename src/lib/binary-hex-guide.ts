import { binaryHexMessages } from "../i18n/binary-hex.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { BINARY_HEX_SAMPLE } from "./tools/binary-hex-sample.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = binaryHexMessages[locale];
  return {
    introduction: m["binaryHex.guide"],
    steps: [m["tool.binary-hex.hint"], m["binaryHex.offsetHint"], m["binaryHex.searchHint"]],
    exampleInput: BINARY_HEX_SAMPLE,
    exampleResult: m["binaryHex.example"],
    limitations: [
      m["binaryHex.sourceLimit"], m["binaryHex.patternHint"], m["binaryHex.utf8Hint"],
      m["binaryHex.execution"], m["binaryHex.privacy"],
    ],
  };
}

export const binaryHexGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
