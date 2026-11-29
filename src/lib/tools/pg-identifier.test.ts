import { describe, expect, it } from "vite-plus/test";
import { analyzePgIdentifiers, formatPgIdentifier } from "./pg-identifier";

const valid = (line: number, original: string, preview = original) => ({
  line, original, preview, bytes: Buffer.byteLength(original), previewBytes: Buffer.byteLength(preview),
  truncated: Buffer.byteLength(preview) < Buffer.byteLength(original), error: null,
});

describe("PostgreSQL identifier preview", () => {
  it("accepts LF and CRLF, keeps physical line numbers, and preserves unparsed names", () => {
    expect(analyzePgIdentifiers('\n Foo \r\n"Order".ID\r\né\ne\u0301\n ', "preserve")).toEqual({
      limit: null, groups: [], rows: [
        valid(2, " Foo "), valid(3, '"Order".ID'), valid(4, "é"), valid(5, "e\u0301"), valid(6, " "),
      ],
    });
    expect(analyzePgIdentifiers("\n\r\n", "preserve")).toEqual({ limit: null, rows: [], groups: [] });
  });

  it("clips the longest complete UTF-8 prefix without skipping bytes that do not fit", () => {
    const cases = [
      ["a".repeat(63), "a".repeat(63)], ["b".repeat(64), "b".repeat(63)],
      ["c".repeat(61) + "éz", "c".repeat(61) + "é"],
      ["d".repeat(62) + "éz", "d".repeat(62)],
      ["界".repeat(21) + "z", "界".repeat(21)], ["界".repeat(20) + "😀z", "界".repeat(20)],
      ["😀".repeat(15) + "界a", "😀".repeat(15) + "界"],
      ["😀".repeat(16), "😀".repeat(15)], ["\uFEFF" + "f".repeat(61), "\uFEFF" + "f".repeat(60)],
      ["g".repeat(62) + "e\u0301", "g".repeat(62) + "e"],
    ];
    expect(analyzePgIdentifiers(cases.map(([name]) => name).join("\n"), "preserve").rows)
      .toEqual(cases.map(([name, preview], i) => valid(i + 1, name!, preview)));
  });

  it("groups equal previews only when two original names differ, keeping repeated occurrences", () => {
    const prefix = "a".repeat(63);
    expect(analyzePgIdentifiers([prefix, "", prefix + "b", prefix, "Other", "Other", prefix + "c"].join("\n"), "preserve").groups)
      .toEqual([{ preview: prefix, lines: [1, 3, 4, 7] }]);
    expect(analyzePgIdentifiers("A\na\nZ\nz\nA\n", "fold-ascii").groups)
      .toEqual([{ preview: "a", lines: [1, 2, 5] }, { preview: "z", lines: [3, 4] }]);
    expect(analyzePgIdentifiers("A\na", "preserve").groups).toEqual([]);
    expect(analyzePgIdentifiers("é\ne\u0301", "preserve").groups).toEqual([]);
  });

  it("folds only supported ASCII shapes without treating keywords or dollar signs as SQL", () => {
    const long = "_W".repeat(34);
    const input = ["SELECT", "_A0$z", "0a", '"Mixed"', "naïve", " A", "x.y", "a\t", "$a", "x\u2028", long].join("\n");
    const result = analyzePgIdentifiers(input, "fold-ascii");
    expect(result.rows).toEqual([
      valid(1, "SELECT", "select"), valid(2, "_A0$z", "_a0$z"),
      ...Array.from({ length: 8 }, (_, i) => ({ line: i + 3, error: "asciiSyntax" })),
      valid(11, long, long.toLowerCase().slice(0, 63)),
    ]);
  });

  it("excludes invalid input rows while retaining valid rows and line numbers", () => {
    const report = analyzePgIdentifiers("ab\u0000c\n\uD800\n\uDC00\n😀\na\rb\n\r\nlast\r", "preserve");
    expect(report).toEqual({ limit: null, groups: [], rows: [
      { line: 1, error: "nul" }, { line: 2, error: "surrogate" }, { line: 3, error: "surrogate" },
      valid(4, "😀"), { line: 5, error: "bareCr" }, { line: 7, error: "bareCr" },
    ] });
  });

  it("enforces independent inclusive byte and physical-line limits atomically", () => {
    const payload = Array.from({ length: 16 }, () => "界".repeat(170)).join("\r\n") + "\r\n";
    expect(Buffer.byteLength(payload)).toBe(8192);
    expect(analyzePgIdentifiers(payload, "preserve").rows).toHaveLength(16);
    expect(analyzePgIdentifiers(payload + "a", "preserve")).toEqual({ limit: "inputBytes", rows: [], groups: [] });
    expect(analyzePgIdentifiers("\n".repeat(63) + "a\n", "preserve").rows).toEqual([valid(64, "a")]);
    expect(analyzePgIdentifiers("\n".repeat(64) + "a", "preserve")).toEqual({ limit: "lines", rows: [], groups: [] });
    const exact = "é".repeat(256);
    expect(analyzePgIdentifiers(`${exact}\n${exact}a\na`, "preserve").rows).toEqual([
      valid(1, exact, "é".repeat(31)), { line: 2, error: "lineBytes" }, valid(3, "a"),
    ]);
  });

  it("makes spaces at the edges, bidi controls and a literal escape distinguishable in previews", () => {
    expect(formatPgIdentifier(" <i>\u202E\u200D\t\u2028 ")).toBe('" <i>\\u{202E}\\u{200D}\\t\\u{2028} "');
    expect(formatPgIdentifier("x\\u{202E}")).toBe('"x\\\\u{202E}"');
  });
});
