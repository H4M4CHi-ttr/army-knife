import { sqliteVarintMessages } from "../i18n/sqlite-varint.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = sqliteVarintMessages[locale];
  return {
    introduction: m["varint.ninth"],
    steps: [m["varint.edit"], m["varint.range"], m["varint.format"]],
    exampleInput: "300",
    exampleResult: m["varint.example"],
    limitations: [m["tool.sqlite-varint.hint"]],
  };
}

export const sqliteVarintGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
