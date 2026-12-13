import { lspPositionMessages } from "../i18n/lsp-position.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { LSP_SAMPLE } from "./tools/lsp-position.ts";

function guide(locale: Locale): ToolGuide {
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
} satisfies Record<Locale, ToolGuide>;
