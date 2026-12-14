import { describe, expect, it } from "vite-plus/test";
import {
  ToolError,
  assertInputSize,
  assertWellFormedUnicode,
  exceedsUtf8Bytes,
  hasAsciiControl,
} from "./errors";

describe("shared tool error and input guards", () => {
  it("checks exact UTF-8 byte bounds", () => {
    expect(exceedsUtf8Bytes("abc", 3)).toBe(false);
    expect(exceedsUtf8Bytes("abcd", 3)).toBe(true);
    expect(exceedsUtf8Bytes("あ", 3)).toBe(false);
    expect(exceedsUtf8Bytes("あ", 2)).toBe(true);
    expect(() => assertInputSize("あ", 3)).not.toThrow();
    expect(() => assertInputSize("あ", 2)).toThrowError(
      expect.objectContaining({ name: "ToolError", code: "INPUT_TOO_LARGE", detail: "2" }),
    );
  });

  it("accepts valid astral pairs and rejects lone UTF-16 surrogates", () => {
    expect(() => assertWellFormedUnicode("Hello 日本語 👋", "BAD_UNICODE")).not.toThrow();
    for (const malformed of ["\ud800", "\udfff", "a\ud83d", "\udc00z", "\ud800\ud800"]) {
      expect(() => assertWellFormedUnicode(malformed, "BAD_UNICODE")).toThrowError(
        expect.objectContaining({ name: "ToolError", code: "BAD_UNICODE" }),
      );
    }
  });

  it("detects C0 controls and optional DEL", () => {
    expect(hasAsciiControl("plain text ~")).toBe(false);
    expect(hasAsciiControl("a\u0000b")).toBe(true);
    expect(hasAsciiControl("a\u001fb")).toBe(true);
    expect(hasAsciiControl("a\u007fb")).toBe(true);
    expect(hasAsciiControl("a\u007fb", false)).toBe(false);
    expect(new ToolError("SAMPLE").message).toBe("SAMPLE");
  });
});
