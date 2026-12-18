import { dnsSerialMessages } from "../i18n/dns-serial.ts";
import type { Locale } from "./preferences";
import type { ToolGuide } from "./tool-guides";
import { serialSample } from "./tools/dns-serial.ts";

function guide(locale: Locale): ToolGuide {
  const m = dnsSerialMessages[locale];
  const { current, candidate } = serialSample;
  return {
    introduction: m["dnsSerial.intro"],
    steps: [m["dnsSerial.enter"], m["dnsSerial.set"], m["dnsSerial.check"]],
    exampleInput: current + " → " + candidate,
    exampleResult: m["dnsSerial.example"],
    limitations: [m["dnsSerial.scope"], m["tool.dns-serial.hint"]],
  };
}

export const dnsSerialGuide = {
  en: guide("en"), ja: guide("ja"), "zh-CN": guide("zh-CN"), "zh-TW": guide("zh-TW"), ko: guide("ko"),
} satisfies Record<Locale, ToolGuide>;
