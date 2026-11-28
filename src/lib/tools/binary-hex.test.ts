import { describe, expect, it, vi } from "vite-plus/test";
import { ToolError } from "./errors";
import {
  BINARY_HEX_LIMITS,
  calculateBinaryPage,
  decodeBinaryPreview,
  findBinaryPattern,
  formatBinaryDump,
  parseBinaryHex,
  parseBinaryOffset,
  prepareBinarySearch,
  readBinarySlice,
  sliceBinary,
} from "./binary-hex";

function throwsCode(run: () => unknown, code: string) {
  expect(run).toThrow(expect.objectContaining({ code }));
}

describe("binary hex viewer", () => {
  it("accepts only complete hexadecimal bytes and ASCII whitespace between byte pairs", () => {
    expect([...parseBinaryHex("0aF0 01\t23\r\n00  ")]).toEqual([10, 240, 1, 35, 0]);
    expect([...parseBinaryHex("")]).toEqual([]);
    for (const invalid of ["0", "F F", "00:11", "0xFF", "FF\u00a0FF", "00\v11", "00\f11", "00\ufeff", "００", "00\u0000"]) {
      throwsCode(() => parseBinaryHex(invalid), "BINARY_HEX_SYNTAX");
    }
    const limit = BINARY_HEX_LIMITS.hexCharacters;
    expect(parseBinaryHex("00".repeat(limit / 2))).toHaveLength(limit / 2);
    throwsCode(() => parseBinaryHex(" ".repeat(limit + 1)), "BINARY_HEX_TEXT_LIMIT");
  });

  it("parses exact nonnegative decimal and hexadecimal positions above 32 bits", () => {
    expect(parseBinaryOffset("0x100000011")).toBe(4294967313);
    expect(parseBinaryOffset("4294967313")).toBe(4294967313);
    expect(parseBinaryOffset("0X00")).toBe(0);
    expect(parseBinaryOffset("9007199254740991")).toBe(Number.MAX_SAFE_INTEGER);
    for (const invalid of ["", "-0", "+2", "0x", "0b10", "1e3", "0.5", "1_000", " 1", "1\n", "9007199254740992", "0x20000000000001"]) {
      throwsCode(() => parseBinaryOffset(invalid), "BINARY_HEX_OFFSET");
    }
  });

  it("starts a page at the requested offset and handles empty and EOF pages", () => {
    expect(calculateBinaryPage(0, 0)).toEqual({ start: 0, end: 0 });
    expect(calculateBinaryPage(600, 27)).toEqual({ start: 27, end: 539 });
    expect(calculateBinaryPage(600, 598)).toEqual({ start: 598, end: 600 });
    expect(calculateBinaryPage(600, 600)).toEqual({ start: 600, end: 600 });
    throwsCode(() => calculateBinaryPage(600, 601), "BINARY_HEX_OFFSET");
    const max = BINARY_HEX_LIMITS.fileBytes;
    expect(calculateBinaryPage(max, max - 12)).toEqual({ start: max - 12, end: max });
    throwsCode(() => calculateBinaryPage(max + 1, 0), "BINARY_HEX_FILE_LIMIT");
  });

  it("reads only the requested Blob slices and verifies the byte count", async () => {
    const file = new File([new Uint8Array([10, 22, 30, 40])], "private-file");
    const slice = vi.spyOn(file, "slice");
    const whole = vi.spyOn(file, "arrayBuffer");
    const partial = sliceBinary(file, { start: 1, end: 3 });
    expect(partial).toBeInstanceOf(Blob);
    expect(partial).not.toBeInstanceOf(File);
    if (!(partial instanceof Blob)) throw new Error("Expected a Blob");
    expect(await readBinarySlice(partial, 2)).toEqual(Uint8Array.of(22, 30));
    expect(slice).toHaveBeenCalledWith(1, 3);
    expect(whole).not.toHaveBeenCalled();
    expect(await readBinarySlice(sliceBinary(file, { start: 4, end: 4 }), 0)).toHaveLength(0);
    throwsCode(() => readBinarySlice(partial, 3), "BINARY_HEX_READ");
    vi.spyOn(partial, "arrayBuffer")
      .mockResolvedValueOnce(Uint8Array.of(22).buffer)
      .mockRejectedValueOnce(new Error("private-file"));
    await expect(readBinarySlice(partial, 2)).rejects.toEqual(new ToolError("BINARY_HEX_READ"));
    await expect(readBinarySlice(partial, 2)).rejects.toEqual(new ToolError("BINARY_HEX_READ"));
    expect(await readBinarySlice(sliceBinary(Uint8Array.of(3, 4), { start: 1, end: 2 }), 1)).toEqual(Uint8Array.of(4));
  });

  it("formats 16-byte rows with byte-exact printable ASCII and full-width offsets", () => {
    const payload = Uint8Array.of(0x00, 0x1f, 0x20, 0x3c, 0x41, 0x7e, 0x7f, 0xff, 65, 66, 67, 68, 69, 70, 71, 72, 73);
    const formatted = formatBinaryDump(payload, 0x100000007);
    expect(formatted).toBe(
      "0x100000007  00 1F 20 3C 41 7E 7F FF 41 42 43 44 45 46 47 48  |.. <A~..ABCDEFGH|\n" +
      "0x100000017  " + "49".padEnd(47) + "  |I|\n",
    );
  });

  it("decodes each page independently and escapes controls, bidi formatting, and BOM", () => {
    expect(decodeBinaryPreview(Uint8Array.of(0x81, 0x00, 0xc3))).toBe("�\\u{0000}�");
    expect(decodeBinaryPreview(Uint8Array.of(0xa9, 0x41))).toBe("�A");
    expect(decodeBinaryPreview(new TextEncoder().encode("\ufeff<em>日本語\u202e\n\u2028")))
      .toBe("\\u{FEFF}<em>日本語\\u{202E}\\u{000A}\\u{2028}");
  });

  it("validates complete search windows without clamping or reading outside", () => {
    const limit = BINARY_HEX_LIMITS.searchBytes;
    expect(prepareBinarySearch(3, "00 11", "0x1", "2")).toEqual({
      pattern: Uint8Array.of(0, 17), range: { start: 1, end: 3 },
    });
    expect(prepareBinarySearch(limit + 1, "FF", "1", String(limit)).range).toEqual({ start: 1, end: limit + 1 });
    for (const [start, length] of [["0", "0"], ["8", "1"], ["6", "3"], ["0", String(limit + 1)]]) {
      throwsCode(() => prepareBinarySearch(8, "00", start, length), "BINARY_HEX_RANGE");
    }
    throwsCode(() => prepareBinarySearch(8, " ", "0", "1"), "BINARY_HEX_PATTERN_LIMIT");
    throwsCode(() => prepareBinarySearch(8, "AB".repeat(BINARY_HEX_LIMITS.patternBytes + 1), "0", "1"), "BINARY_HEX_PATTERN_LIMIT");
  });

  it("counts overlapping matches at absolute offsets while capping visible positions", () => {
    const base = 0x100000011;
    expect(findBinaryPattern(Uint8Array.of(0, 1, 0, 1, 0, 1), Uint8Array.of(0, 1, 0, 1), base))
      .toEqual({ total: 2, offsets: [base, base + 2] });
    const total = BINARY_HEX_LIMITS.previewMatches + 10;
    const result = findBinaryPattern(new Uint8Array(total), Uint8Array.of(0), base);
    expect(result).toEqual({
      total, offsets: Array.from({ length: BINARY_HEX_LIMITS.previewMatches }, (_, index) => base + index),
    });
    expect(findBinaryPattern(Uint8Array.of(255), Uint8Array.of(255, 0), 0)).toEqual({ total: 0, offsets: [] });
    throwsCode(() => findBinaryPattern(Uint8Array.of(0), new Uint8Array(), 0), "BINARY_HEX_PATTERN_LIMIT");
  });
});
