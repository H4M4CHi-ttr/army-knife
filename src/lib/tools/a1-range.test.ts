import { describe, expect, it } from "vite-plus/test";
import { a1Range } from "./a1-range";

describe("A1 to GridRange indexes", () => {
  it("keeps the inclusive final cell in the half-open result", () => {
    const result = a1Range("$b2:D$5");
    expect(result).toMatchObject({ rows: 4, columns: 3, cells: 12 });
    expect(JSON.parse(result!.json)).toEqual({
      startRowIndex: 1, endRowIndex: 5, startColumnIndex: 1, endColumnIndex: 4,
    });
  });
  it.each([["A", 1], ["Z", 26], ["AA", 27], ["ZZ", 702], ["AAA", 703], ["XFD", 16384]] as const)(
    "handles single cells in %s", (label, column) => {
      expect(a1Range(label + "1")).toMatchObject({
        bounds: { startRowIndex: 0, endRowIndex: 1, startColumnIndex: column - 1, endColumnIndex: column },
        cells: 1,
      });
    });
  it("counts the entire grid exactly without expanding cells", () => {
    expect(a1Range("$A$1:$XFD$1048576")?.cells).toBe(17179869184);
    expect(a1Range("$XFD$1048576:$XFD$1048576")?.cells).toBe(1);
  });
  it("rejects unsupported, reversed and out-of-range input", () => {
    for (const text of ["", "A0", "A01", "A1:", ":B1", "A1:A2:B3", "A:B", "1:2", "A1\n",
      "A1 B2", "A1,B2", "B2:A3", "B2:C1", "Sheet!A1", "=A1", "Ａ1", "K1", "A1$", "XFE1",
      "A1048577", "$XFD$1048576:$XFD$10485760"])
      expect(a1Range(text), text).toBeNull();
  });
});
