import { cssGridPlacementMessages } from "../i18n/css-grid-placement.ts";
import { gridPlacementSample } from "./tools/css-grid-placement.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";

function guide(locale: Locale): ToolGuide {
  const m = cssGridPlacementMessages[locale];
  return {
    introduction: m["tool.css-grid-placement.hint"],
    steps: [m["cssGrid.input"], m["cssGrid.legend"]],
    exampleInput: [
      `grid-template-rows: repeat(${gridPlacementSample.rows}, 1fr)`,
      `grid-template-columns: repeat(${gridPlacementSample.columns}, 1fr)`,
      `grid-row: ${gridPlacementSample.row}`,
      `grid-column: ${gridPlacementSample.column}`,
    ].join("\n"),
    exampleResult: m["cssGrid.example"],
    limitations: [m["cssGrid.scope"], m["cssGrid.limits"]],
  };
}

export const cssGridPlacementGuide = {
  en: guide("en"),
  ja: guide("ja"),
  "zh-CN": guide("zh-CN"),
  "zh-TW": guide("zh-TW"),
  ko: guide("ko"),
} satisfies Record<Locale, ToolGuide>;
