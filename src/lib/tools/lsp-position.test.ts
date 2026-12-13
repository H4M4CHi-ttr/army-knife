import { describe, expect, it } from "vite-plus/test";
import { convertPosition, LSP_LIMIT, LSP_SAMPLE, type Encoding } from "./lsp-position";

describe("LSP position conversion", () => {
  it.each([["UTF-8", "5"], ["UTF-16", "3"], ["UTF-32", "2"]] as const)(
    "finds the same boundary from %s", (encoding, character) => {
      expect(convertPosition(LSP_SAMPLE, "1", character, encoding)).toEqual({
        kind: "result", line: 1, clamped: false, next: "U+754C",
        columns: { "UTF-8": 5, "UTF-16": 3, "UTF-32": 2 }, bytes: 11, units: 9,
      });
    },
  );

  it.each(["\n", "\r", "\r\n"])("counts %j once as a line break and preserves document offsets", eol => {
    const text = "界" + eol + eol;
    expect(convertPosition(text, "1", "1", "UTF-16")).toMatchObject({
      kind: "result", bytes: 3 + eol.length, units: 1 + eol.length, clamped: true, next: null,
    });
    expect(convertPosition(text, "2", "0", "UTF-8")).toMatchObject({
      kind: "result", bytes: 3 + 2 * eol.length, units: text.length, clamped: false,
    });
    expect(convertPosition(text, "3", "0", "UTF-32")).toEqual({ kind: "range" });
  });

  it("counts a BOM, tabs, combining marks and Unicode line separators as document content", () => {
    expect(convertPosition("\uFEFF\te\u0301\u2028😀", "0", "3", "UTF-32")).toMatchObject({
      bytes: 5, units: 3, next: "U+0301",
    });
    expect(convertPosition("\uFEFF\te\u0301\u2028😀", "0", "10", "UTF-8")).toMatchObject({
      bytes: 10, units: 5, next: "U+1F600",
    });
  });

  it("clamps past the line but never crosses into its line terminator", () => {
    expect(convertPosition("😀\r\nx", "0", "2147483647", "UTF-16")).toMatchObject({
      clamped: true, columns: { "UTF-8": 4, "UTF-16": 2, "UTF-32": 1 }, next: null, bytes: 4,
    });
    expect(convertPosition("😀\r\nx", "0", "4", "UTF-8")).toMatchObject({ clamped: false, next: null });
  });

  it("rejects positions inside UTF-8 sequences and UTF-16 surrogate pairs", () => {
    for (const [encoding, offsets] of [["UTF-8", [1, 2, 3, 5, 6]], ["UTF-16", [1]]] as [Encoding, number[]][]) {
      for (const offset of offsets) expect(convertPosition("😀界", "0", String(offset), encoding)).toEqual({ kind: "split" });
    }
  });

  it.each(["", "1.5", " 1", "1e2", "-1", "００", "2147483648", "00000000000"])("rejects invalid coordinates %j", value => {
    expect(convertPosition("a", value, "0", "UTF-8")).toEqual({ kind: "lineError" });
    expect(convertPosition("a", "0", value, "UTF-8")).toEqual({ kind: "characterError" });
  });

  it("checks the whole UTF-8 input before reporting any result", () => {
    const text = "界" + "x".repeat(LSP_LIMIT - 3);
    expect(convertPosition(text, "0", "0", "UTF-16")).toMatchObject({ kind: "result", next: "U+754C" });
    expect(convertPosition(text + "x", "0", "0", "UTF-16")).toEqual({ kind: "size" });
    expect(convertPosition("a\n\ud800", "0", "0", "UTF-16")).toEqual({ kind: "unicode" });
  });
});
