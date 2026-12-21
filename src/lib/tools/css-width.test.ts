import { describe, expect, it } from "vite-plus/test";
import { compareWidths, widthFields, widthSample } from "./css-width";

describe("CSS width constraints", () => {
  it("prioritizes the minimum even when the maximum was applied first", () => {
    expect(compareWidths(widthSample)).toMatchObject({
      rule: "min-width", target: 320, conflict: true, floor: false,
      boxes: [{ content: 320, total: 356 }, { content: 284, total: 320 }],
    });
  });
  it.each([
    ["0", "12", "20", 12, "min-width"],
    ["90", "0", "20", 20, "max-width"],
    ["7", "7", "7", 7, "width"],
    ["12", "0", "none", 12, "width"],
    ["0", "100", "0", 100, "min-width"],
    ["0000", "0", "0", 0, "width"],
  ] as const)("resolves %s within %s and %s", (width, min, max, target, rule) => {
    expect(compareWidths({ ...widthSample, width, "min-width": min, "max-width": max })).toMatchObject({ target, rule });
  });
  it("keeps both edges when the border box cannot shrink further", () => {
    expect(compareWidths({ ...widthSample, "min-width": "0", "max-width": "12" })).toMatchObject({
      floor: true, boxes: [{ content: 12, total: 48 }, { content: 0, total: 36 }],
    });
    expect(compareWidths({ ...widthSample, "min-width": "0", "max-width": "36" })?.floor).toBe(false);
  });
  it("handles all-zero dimensions and the upper bound without approximation", () => {
    for (const value of ["0", "9999"]) {
      const result = compareWidths({ width: value, "min-width": value, "max-width": value, padding: value, "border-width": value })!;
      expect(result.boxes[0].total).toBe(Number(value) * 5);
      expect(result.scale).toBeGreaterThan(0);
    }
  });
  it.each(["", "-1", "1.5", "+1", "1e2", "１", "1px", "1\n2", " 1", "10000", "00000", "auto"])("rejects %j", invalid => {
    for (const key of widthFields) expect(compareWidths({ ...widthSample, [key]: invalid })).toBeNull();
  });
  it("accepts none only for max-width", () => {
    for (const key of widthFields) expect(Boolean(compareWidths({ ...widthSample, [key]: "none" }))).toBe(key === "max-width");
  });
});
