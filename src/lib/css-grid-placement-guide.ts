import { cssGridPlacementMessages } from "../i18n/css-grid-placement.ts";
import { gridPlacementSample } from "./tools/css-grid-placement.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";

function guide(locale: CoreLocale): ToolGuide {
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
} satisfies Record<CoreLocale, ToolGuide>;
