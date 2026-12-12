import { webVttMessages } from "../i18n/webvtt.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { WEBVTT_SAMPLE } from "./tools/webvtt.ts";

function guide(locale: Locale): ToolGuide {
  const m = webVttMessages[locale];
  return {
    introduction: m["webvtt.intro"],
    steps: [m["webvtt.paste"], m["webvtt.repair"]],
    exampleInput: WEBVTT_SAMPLE,
    exampleResult: m["webvtt.example"],
    limitations: [m["tool.webvtt.hint"], m["webvtt.privacy"], m["webvtt.limits"]],
  };
}

export const webVttGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<Locale, ToolGuide>;
