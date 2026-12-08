import { mcpToolsListMessages } from "../i18n/mcp-tools-list.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { MCP_TOOLS_LIST_SAMPLES } from "./tools/mcp-tools-list-sample.ts";

function guide(locale: Locale): ToolGuide {
  const m = mcpToolsListMessages[locale];
  return {
    introduction: m["tool.mcp-tools-list.description"],
    steps: [m["tool.mcp-tools-list.hint"], m["mcpToolsList.guideCheck"]],
    exampleInput: MCP_TOOLS_LIST_SAMPLES[0],
    exampleResult: m["mcpToolsList.example"],
    limitations: [m["mcpToolsList.scope"], m["mcpToolsList.coverage"], m["mcpToolsList.limits"], m["mcpToolsList.privacy"]],
  };
}

export const mcpToolsListGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<Locale, ToolGuide>;
