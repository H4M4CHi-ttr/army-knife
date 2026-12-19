import { lspPositionMessages } from "../i18n/lsp-position.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { LSP_SAMPLE } from "./tools/lsp-position.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = lspPositionMessages[locale];
  return {
    introduction: m["lsp.intro"],
    steps: [m["lsp.paste"], m["tool.lsp-position.hint"]],
    exampleInput: LSP_SAMPLE,
    exampleResult: m["lsp.example"],
    limitations: [m["lsp.limit"], m["lsp.scope"], m["lsp.privacy"]],
  };
}

export const lspPositionGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
