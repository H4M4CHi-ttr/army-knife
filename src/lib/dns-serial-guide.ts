import { dnsSerialMessages } from "../i18n/dns-serial.ts";
import type { CoreLocale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { serialSample } from "./tools/dns-serial.ts";

function guide(locale: CoreLocale): ToolGuide {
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
} satisfies Record<CoreLocale, ToolGuide>;
