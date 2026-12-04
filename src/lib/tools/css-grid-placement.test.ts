import { describe, expect, it } from "vite-plus/test";
import { gridLineLabel, gridPlacementLimits, parseExplicitTracks, resolveGridAxis } from "./css-grid-placement";

describe("numeric CSS Grid placement", () => {
  it.each([
    ["1 / -1", 1, 4, 0, 0],
    ["4 / 2", 2, 4, 0, 0],
    ["-1 / 4", 4, 5, 0, 1],
    ["  +2  ", 2, 3, 0, 0],
    ["-6 / span 3", -1, 2, 2, 0],
    ["2 / SPAN\t+4", 2, 6, 0, 2],
    ["3 span / 1", -2, 1, 3, 0],
    ["-5 / 6", 0, 6, 1, 2],
    ["-7 / -6", -2, -1, 3, 0],
    ["6 / 7", 6, 7, 0, 3],
  ])("resolves %s from the explicit grid", (value, start, end, before, after) => {
    expect(resolveGridAxis(3, value)).toEqual({
      grid: { first: 1 - before, last: 4 + after, start, end, explicitEnd: 4, before, after },
    });
  });

  it.each([
    "", "0", "-0", "auto", "1 / auto", "auto / 1", "x / 2", "2 / span x", "span 2", "span 2 / span 3",
    "1 /", "/ 2", "1 / 2 / 3", "2 / span -1", "2 / span 0", "2 / span1", "1 / 1.0", "1e1", "1 /2",
  ])("rejects unsupported or malformed syntax %j", value => {
    expect(resolveGridAxis(3, value)).toEqual({ error: "syntax" });
  });

  it("bounds exact integers and total tracks, including both implicit sides", () => {
    const { characters } = gridPlacementLimits;
    expect(parseExplicitTracks(" +12 ")).toBe(12);
    expect(parseExplicitTracks("1")).toBe(1);
    for (const value of ["", "0", "-1", "13", "1e1", "1.0", "１２", "1".repeat(characters + 1)]) {
      expect(parseExplicitTracks(value)).toBeNull();
    }
    expect(resolveGridAxis(12, "-25 / 13")).toHaveProperty("grid.before", 12);
    expect(resolveGridAxis(12, "-24 / 14")).toHaveProperty("grid.after", 1);
    for (const value of ["-25 / 14", "25", "26 / 25", "1 / span 25", "9".repeat(characters)]) {
      expect(resolveGridAxis(12, value)).toEqual({ error: "tracks" });
    }
    expect(resolveGridAxis(3, "0".repeat(characters - 1) + "1")).toHaveProperty("grid.start", 1);
    expect(resolveGridAxis(3, "0".repeat(characters) + "1")).toEqual({ error: "length" });
  });

  it("uses CSS line numbers without assigning zero or two labels to an implicit line", () => {
    expect([-1, 0, 1, 2, 3, 4, 5, 6].map(line => gridLineLabel(line, 4))).toEqual([
      "-6", "-5", "1 · -4", "2 · -3", "3 · -2", "4 · -1", "5", "6",
    ]);
  });
});
