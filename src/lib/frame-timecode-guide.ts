import { frameTimecodeMessages } from "../i18n/frame-timecode.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { FRAME_SAMPLE } from "./tools/frame-timecode.ts";

function guide(locale: CoreLocale): ToolGuide {
  const m = frameTimecodeMessages[locale];
  return {
    introduction: m["frame.intro"],
    steps: [m["frame.choose"], m["frame.enter"], m["frame.step"]],
    exampleInput: [FRAME_SAMPLE.rate, FRAME_SAMPLE.input].join("\n"),
    exampleResult: m["frame.example"],
    limitations: [m["frame.scope"], m["tool.frame-timecode.hint"], m["frame.df"].replace("{first}", "02 (29.97 DF) / 04 (59.94 DF)")],
  };
}

export const frameTimecodeGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<CoreLocale, ToolGuide>;
