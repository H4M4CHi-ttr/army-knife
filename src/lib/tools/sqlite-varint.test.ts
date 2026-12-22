import { describe, expect, it } from "vite-plus/test";
import { fromHex, fromRowid } from "./sqlite-varint";

describe("SQLite rowid varints", () => {
  it.each([
    ["0", "00"], ["127", "7F"], ["128", "81 00"], ["300", "82 2C"],
    ["72057594037927935", "FF FF FF FF FF FF FF 7F"],
    ["72057594037927936", "80 C0 80 80 80 80 80 80 00"],
    ["9223372036854775807", "BF FF FF FF FF FF FF FF FF"],
    ["-9223372036854775808", "C0 80 80 80 80 80 80 80 00"],
    ["-1", "FF FF FF FF FF FF FF FF FF"],
  ])("round trips %s", (id, hex) => {
    expect(fromRowid(id)).toBe(hex);
    expect(fromHex(hex)).toBe(id);
    expect(fromHex(hex.toLowerCase().replaceAll(" ", ""))).toBe(id);
  });
  it("changes length at each seven-bit boundary", () => {
    for (let i = 1; i <= 8; i++) {
      const limit = 1n << BigInt(7 * i);
      expect(fromRowid(String(limit - 1n))?.split(" ")).toHaveLength(i);
      expect(fromRowid(String(limit))?.split(" ")).toHaveLength(i + 1);
    }
  });
  it("rejects invalid integers and overflow", () => {
    for (const s of ["", " ", "+3", "-", "1.0", "1e2", "1\n", "0".repeat(21), "9223372036854775808", "-9223372036854775809"])
      expect(fromRowid(s)).toBeNull();
  });
  it("rejects malformed, unfinished, trailing and nonminimal bytes", () => {
    for (const s of ["", "0", "GG", "8 100", "81  00", "81\n00", "80", "FF".repeat(8), "FF".repeat(10), "00 01", "80 00", "80".repeat(8) + "FF"])
      expect(fromHex(s)).toBeNull();
  });
});
