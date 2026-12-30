import type { Locale } from "./locales.ts";
import type { ToolGuide } from "./guide-schema.ts";
import { gltfMessages } from "../i18n/gltf-accessor.ts";

export function gltfGuide(locale: Locale): ToolGuide {
  const m = gltfMessages[locale];
  return {
    introduction: m["tool.gltf-accessor.description"],
    steps: [m["gltf.configure"], m["gltf.read"]],
    exampleInput: "VEC3 · FLOAT (5126) · count 3 · accessor.byteOffset 12 · bufferView.byteOffset 64 · byteLength 72 · byteStride 24",
    exampleResult: m["gltf.example"],
    limitations: [m["tool.gltf-accessor.hint"], m["gltf.rule"], m["gltf.error"]],
  };
}
export const gltfCoreGuide = { ja: gltfGuide("ja"), en: gltfGuide("en"), "zh-CN": gltfGuide("zh-CN"), "zh-TW": gltfGuide("zh-TW"), ko: gltfGuide("ko") };
