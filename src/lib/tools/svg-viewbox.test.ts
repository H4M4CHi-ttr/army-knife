import { describe, expect, it } from "vite-plus/test";
import { fitViewBox, makeViewBoxPreview, parseViewBoxNumber, viewBoxAlignments } from "./svg-viewbox";

const sample = {
  minX: 0, minY: 0, boxWidth: 100, boxHeight: 100, viewportWidth: 240, viewportHeight: 120,
};

describe("SVG viewBox fit", () => {
  it("computes meet and slice against a landscape viewport", () => {
    expect(fitViewBox(sample, "xMidYMid", "meet")).toMatchObject({
      scaleX: 1.2, scaleY: 1.2, translateX: 60, translateY: 0,
      fitted: { x: 60, y: 0, width: 120, height: 120 },
      visible: { x: 60, y: 0, width: 120, height: 120 },
    });
    expect(fitViewBox(sample, "xMidYMid", "slice")).toMatchObject({
      scaleX: 2.4, scaleY: 2.4, translateX: 0, translateY: -60,
      fitted: { x: 0, y: -60, width: 240, height: 240 },
      visible: { x: 0, y: 0, width: 240, height: 120 },
    });
  });

  it("aligns on both axes for every SVG anchor with an offset origin", () => {
    const alignments = [
      ["xMinYMin", 0, 0], ["xMidYMin", 1, 0], ["xMaxYMin", 2, 0],
      ["xMinYMid", 0, 1], ["xMidYMid", 1, 1], ["xMaxYMid", 2, 1],
      ["xMinYMax", 0, 2], ["xMidYMax", 1, 2], ["xMaxYMax", 2, 2],
    ] as const;
    expect(Object.keys(viewBoxAlignments)).toHaveLength(10);
    for (const [alignment, x, y] of alignments) {
      const origin = { ...sample, minX: -10, minY: 5 };
      expect(fitViewBox(origin, alignment, "meet")).toMatchObject({
        translateX: 12 + 60 * x, translateY: -6,
      });
      expect(fitViewBox(origin, alignment, "slice")).toMatchObject({
        translateX: 24, translateY: -12 - 60 * y,
      });
      expect(fitViewBox({ ...origin, viewportWidth: 120, viewportHeight: 240 }, alignment, "meet"))
        .toMatchObject({ translateX: 12, translateY: -6 + 60 * y });
      expect(fitViewBox({ ...origin, viewportWidth: 120, viewportHeight: 240 }, alignment, "slice"))
        .toMatchObject({ translateX: 24 - 60 * x, translateY: -12 });
    }
  });

  it("stretches independently with none", () => {
    const offset = { ...sample, minX: -2.5, minY: 0.25 };
    for (const mode of ["meet", "slice"] as const) {
      const fit = fitViewBox(offset, "none", mode);
      expect(fit).toMatchObject({ scaleX: 2.4, scaleY: 1.2, translateX: 6, translateY: -0.3 });
      expect(fit.fitted).toEqual(fit.viewport);
      expect(fit.visible).toEqual(fit.viewport);
    }
  });

  it("bounds decimal syntax, scale and preview geometry", () => {
    for (const value of ["", " ", "Infinity", "1,5", "1e1", "0x10", "1.0000001", ".", "1000000.000001", "1 ".padEnd(25)]) {
      expect(parseViewBoxNumber(value, false)).toBeNull();
    }
    expect(parseViewBoxNumber(" -.25 ", false)).toBe(-0.25);
    expect(parseViewBoxNumber("-1000000", false)).toBe(-1_000_000);
    expect(parseViewBoxNumber("0", true)).toBeNull();
    expect(parseViewBoxNumber("-.000001", true)).toBeNull();
    expect(parseViewBoxNumber(".000001", true)).toBe(0.000001);
    expect(parseViewBoxNumber("+1000000", true)).toBe(1_000_000);
    expect(parseViewBoxNumber("1 ".padEnd(24), true)).toBe(1);
    const fit = fitViewBox({ ...sample, minX: -1_000_000, boxWidth: 0.000001, viewportWidth: 1_000_000 }, "xMaxYMax", "slice");
    expect(fit.scaleX).toBe(1e12);
    expect(fit.translateX).toBe(1e18);
    const preview = makeViewBoxPreview(fit);
    expect(preview.thin).toBe(true);
    for (const rect of [preview.viewport, preview.fitted, preview.visible]) {
      expect(Object.values(rect).every(Number.isFinite)).toBe(true);
      expect(rect.x).toBeGreaterThanOrEqual(0);
      expect(rect.y).toBeGreaterThanOrEqual(0);
      expect(rect.x + rect.width).toBeLessThanOrEqual(360);
      expect(rect.y + rect.height).toBeLessThanOrEqual(200);
    }
  });
});
