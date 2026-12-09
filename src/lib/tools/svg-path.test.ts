import { describe, expect, it } from "vite-plus/test";
import { parseSvgPath, svgPathCommandLimit, svgPathInputLimit } from "./svg-path";

describe("SVG path command parsing", () => {
  it("resolves all command families, implicit lines, subpaths and relative coordinates after close", () => {
    const parsed = parseSvgPath("m1e1-2 .6.5 h5 v-3 L20,30 c2 3 4 5 6 7 s2 3 4 5 q2 3 4 5 t6 7 z m5 4 H50 V25 Z");
    expect(parsed).toMatchObject({
      kind: "valid",
      hasOutline: true,
      path: "M 10 -2 L 10.6 -1.5 H 15.6 V -4.5 L 20 30 C 22 33 24 35 26 37 S 28 40 30 42 Q 32 45 34 47 T 40 54 Z M 15 2 H 50 V 25 Z",
      rows: [
        { command: "m", arguments: [10, -2], end: [10, -2] },
        { command: "l", arguments: [0.6, 0.5], end: [10.6, -1.5] },
        { command: "h", end: [15.6, -1.5] },
        { command: "v", end: [15.6, -4.5] },
        { command: "L", end: [20, 30] },
        { command: "c", end: [26, 37] },
        { command: "s", end: [30, 42] },
        { command: "q", end: [34, 47] },
        { command: "t", end: [40, 54] },
        { command: "z", arguments: [], end: [10, -2] },
        { command: "m", end: [15, 2] },
        { command: "H", end: [50, 2] },
        { command: "V", end: [50, 25] },
        { command: "Z", end: [15, 2] },
      ],
    });
  });

  it("consumes arc flags individually and preserves zero and negative radius semantics", () => {
    expect(parseSvgPath(" M0,0 A5 5 0 0110 20, -6 0 -450,10 25 29 a3 4 +45 00-5-4 ")).toMatchObject({
      kind: "valid", path: "M 0 0 A 5 5 0 0 1 10 20 A 6 0 -90 1 0 25 29 A 3 4 45 0 0 20 25",
      rows: [
        { command: "M", end: [0, 0] },
        { command: "A", arguments: [5, 5, 0, 0, 1, 10, 20], end: [10, 20] },
        { command: "A", arguments: [-6, 0, -450, 1, 0, 25, 29], end: [25, 29] },
        { command: "a", arguments: [3, 4, 45, 0, 0, -5, -4], end: [20, 25] },
      ],
    });
  });

  it("distinguishes blank data, zero-length paths, and drawable segments", () => {
    expect(parseSvgPath(" \t\n\f\r")).toEqual({ kind: "empty" });
    expect(parseSvgPath("M0 0z M5 6")).toMatchObject({ kind: "valid", hasOutline: false });
    expect(parseSvgPath("M0 0L0 0 M20 20 L20 20 A3 3 0 0 1 20 20")).toMatchObject({
      kind: "valid", hasOutline: false,
    });
    expect(parseSvgPath("M0 0Q5 5 0 0")).toMatchObject({ kind: "valid", hasOutline: true });
  });

  it.each([
    "L1 2", "M1", ",M1 2", "M,1 2", "M1,,2", "M1 2,", "M1 2,L3 4",
    "M1 2z, z", "M1 2z 3 4", "M1e 2", "M1. 2", "M1 2\u00a0L3 4",
    "M1 2ſ0 0 0 0", "M1 2A3 4 0 2 0 5 6", "M1 2A3 4 0 +0 1 5 6",
    "M1 2A3 4 0.01.5 6", '<svg onload="alert(1)">', "M1 2 L3 4 <script>",
  ])("rejects malformed input (%s) without a partial result", (input) => {
    expect(parseSvgPath(input)).toMatchObject({ kind: "error", error: "syntax" });
  });

  it("reports the first missing argument position, including tabs and newlines", () => {
    expect(parseSvgPath("\tM1 2\nL3")).toEqual({ kind: "error", error: "syntax", position: 9 });
  });

  it("enforces exact input, command, and coordinate boundaries", () => {
    expect(parseSvgPath(" ".repeat(svgPathInputLimit - 4) + "M1 2")).toMatchObject({ kind: "valid" });
    expect(parseSvgPath(" ".repeat(svgPathInputLimit) + "M1 2")).toMatchObject({ kind: "error", error: "length" });
    const maximum = "M0 0" + " 1 2".repeat(svgPathCommandLimit - 1);
    expect(parseSvgPath(maximum)).toMatchObject({ kind: "valid" });
    expect(parseSvgPath(maximum + " 1 2")).toMatchObject({ kind: "error", error: "commands" });
    expect(parseSvgPath("M-1e6 1e-6 L1e6 -0")).toMatchObject({ kind: "valid" });
    for (const data of ["M1e999 0", "M1e-999 0", "M.0000009 0", "M1e6 0 h.000001", "M1e6 0 c1 0 0 0 0 0"]) {
      expect(parseSvgPath(data)).toMatchObject({ kind: "error", error: "range" });
    }
  });
});
