import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gunzipSync } from "node:zlib";
import { describe, expect, it } from "vite-plus/test";
import { tools } from "../catalog";
import { searchTools } from "./index";
import { CLASSIFIER_TOOL_IDS, createBrowserClassifier, combineClassifierRankings } from "./classifier-runtime";

const modelPath = resolve(process.cwd(), "public/models/classifier-v1.json.gz");
const benchmarkPath = resolve(process.cwd(), "scripts/search-compare/heldout.json");
const compressed = readFileSync(modelPath);
const trained = createBrowserClassifier(
  JSON.parse(gunzipSync(compressed).toString("utf8")) as unknown,
);
const queries = JSON.parse(readFileSync(benchmarkPath, "utf8")) as {
  items: { language: string; query: string; expected: string }[];
};

describe("browser LinearSVC classifier parity", () => {
  it("loads the exact compressed model with bounded, known dimensions", () => {
    expect(compressed.length).toBeGreaterThan(400_000);
    expect(compressed.length).toBeLessThan(430_000);
    expect(trained.featureCount).toBe(10_265);
    expect(trained.weightBytes).toBe(533_828);
    expect(trained.rank("")).toHaveLength(CLASSIFIER_TOOL_IDS.length);
    expect(tools.length).toBeGreaterThan(CLASSIFIER_TOOL_IDS.length);
  });

  it("reproduces the Python model's measured 120-case recall on all five languages", () => {
    const examples = queries.items;
    expect(examples).toHaveLength(120);
    let top1 = 0;
    let top3 = 0;
    const locales = new Map<string, number>();
    for (const sample of examples) {
      const ranked = trained.rank(sample.query);
      if (ranked[0] === sample.expected) top1++;
      if (ranked.slice(0, 3).includes(sample.expected as typeof ranked[number])) top3++;
      locales.set(sample.language, (locales.get(sample.language) ?? 0) + 1);
    }
    expect(top1).toBe(87);
    expect(top3).toBe(107);
    expect([...locales.values()]).toEqual([24, 24, 24, 24, 24]);
  });

  it("keeps most historical training-tool hits with the enlarged hybrid catalog", () => {
    let top1 = 0;
    let top3 = 0;
    for (const sample of queries.items) {
      const ids = combineClassifierRankings(
        searchTools(sample.query).map((tool) => tool.id),
        trained.rank(sample.query),
        "hybrid",
      );
      if (ids[0] === sample.expected) top1++;
      if (ids.slice(0, 3).includes(sample.expected as typeof ids[number])) top3++;
    }
    expect(top1).toBeGreaterThanOrEqual(55);
    expect(top3).toBeGreaterThanOrEqual(78);
  });

  it("never hides a new tool that the fixed 12-label classifier cannot predict", () => {
    for (const query of ["CORS", "CSS specificity", "file signature magic bytes"]) {
      const lexical = searchTools(query).map((tool) => tool.id);
      const winner = lexical[0];
      expect(winner).toBeDefined();
      expect(CLASSIFIER_TOOL_IDS).not.toContain(winner);
      for (const mode of ["classifier", "hybrid"] as const) {
        const ranked = combineClassifierRankings(lexical, trained.rank(query), mode);
        expect(ranked[0]).toBe(winner);
      }
    }
  });

  it.each([
    ["atlas bleed", "atlas-bleed"],
    ["sprite sheet", "sprite-grid"],
    ["glTF accessor", "gltf-accessor"],
    ["mipmap", "mipmap"],
    ["DIB stride", "dib-stride"],
    ["interleaved PCM", "pcm-offset"],
    ["512e", "sector-boundary"],
    ["LBA 与物理扇区", "sector-boundary"],
    ["LBA와 물리 섹터", "sector-boundary"],
    ["IP 前缀和子网掩码", "cidr"],
    ["IP 접두사와 서브넷 마스크", "cidr"],
    ["MCP tools/list", "mcp-tools-list"],
    ["PostgreSQL bind parameter", "pg-bind"],
    ["PostgreSQL バインドパラメータ", "pg-bind"],
    ["PostgreSQL 绑定参数", "pg-bind"],
    ["PostgreSQL 位置繫結", "pg-bind"],
    ["PostgreSQL 바인드 매개변수", "pg-bind"],
    ["CSS Grid placement", "css-grid-placement"],
    ["CSS Grid 暗黙トラック", "css-grid-placement"],
    ["SVG viewBox", "svg-viewbox"],
    ["SVG viewport transform", "svg-viewbox"],
    ["SVG ビューポート 縦横比", "svg-viewbox"],
    ["SVG 视口缩放", "svg-viewbox"],
    ["SVG 視埠縮放", "svg-viewbox"],
    ["SVG 뷰포트 배율", "svg-viewbox"],
    ["部署后的配置与本地设置有什么不同？", "env"],
    ["从海量应用追踪记录里挑出关键行", "logs"],
    ["移除JSON文字不必要的空格來縮小體積", "json-format"],
    ["JSON Patch", "json-patch"],
    ["RFC 6902", "json-patch"],
    ["RFC6902", "json-patch"],
    ["application/json-patch+json", "json-patch"],
    ["JSON Patch適用プレビュー", "json-patch"],
    ["JSON Patch 执行预览", "json-patch"],
    ["JSON Patch 套用預覽", "json-patch"],
    ["JSON Patch 적용 미리보기", "json-patch"],
    ["RFC 6901", "json-pointer"],
    ["JSON Merge Patch", "json-merge-patch"],
    ["Git status porcelain", "git-status"],
    ["Git ステータス検査", "git-status"],
    ["CSS フォントウェイト", "css-font-weight"],
    ["CSS 글꼴 굵기", "css-font-weight"],
    ["옵티마이저 예상 건수와 실제 레코드 수의 불일치 확인", "explain"],
  ])("keeps a specific result for %s in hybrid search", (query, expected) => {
    const lexical = searchTools(query).map((tool) => tool.id);
    expect(combineClassifierRankings(lexical, trained.rank(query), "hybrid")[0]).toBe(expected);
  });

  it("never trusts malformed or out-of-catalog model data", () => {
    expect(() => createBrowserClassifier(null)).toThrow();
    expect(() => createBrowserClassifier({ format: "unsupported" })).toThrow();
    const source = JSON.parse(gunzipSync(compressed).toString("utf8"));
    source.classes.push("fake-tool");
    expect(() => createBrowserClassifier(source)).toThrow();
  });
});
