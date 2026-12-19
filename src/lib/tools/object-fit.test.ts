import { describe, expect, it } from "vite-plus/test";
import { modes, placeImage, sample, validDimension } from "./object-fit";

describe("CSS object sizing", () => {
  it("crops a wide image in source pixels and applies the negative free space", () => {
    const fit = placeImage(sample, "cover", 75, 50)!;
    expect(fit.left).toBeCloseTo(-350);
    expect(fit.source.left).toBeCloseTo(525);
    expect(fit.source.width).toBeCloseTo(900);
    expect(fit.css).toBe("object-fit: cover;\nobject-position: 75% 50%;");
  });
  it("aligns the bottom edge with unused space above", () => {
    expect(placeImage(sample, "contain", 0, 100)).toMatchObject({ width: 600, height: 337.5, top: 262.5 });
  });
  it("stretches only for fill and respects intrinsic size for none and scale-down", () => {
    const small = { ...sample, width: "60", height: "30" };
    expect(placeImage(small, "fill", 0, 0)).toMatchObject({ width: 600, height: 600 });
    expect(placeImage(small, "scale-down", 100, 0)).toMatchObject({ width: 60, left: 540 });
    expect(placeImage(sample, "scale-down", 0, 0)?.width).toBe(600);
    expect(placeImage(sample, "none", 0, 100)?.source.top).toBe(300);
  });
  it.each(modes)("keeps extreme geometry finite and inside the source for %s", mode => {
    for (const x of [0, 50, 100]) {
      const fit = placeImage({ width: "1", height: "16384", boxWidth: "16384", boxHeight: "1" }, mode, x, x)!;
      expect(fit.source.height).toBeGreaterThan(0);
      expect(fit.source.top + fit.source.height).toBeLessThanOrEqual(16384);
      expect(fit.width).toBeGreaterThan(0);
    }
  });
  it.each(["", "0", "-1", "1.1", "1e3", " 1", "1\n2", "16385", "000001", "１"])("rejects %j", width => {
    expect(validDimension(width)).toBe(false);
    expect(placeImage({ ...sample, width }, "fill", 0, 0)).toBeNull();
  });
  it.each([-1, 100.5, 101, NaN])("rejects invalid positions", p => {
    expect(placeImage(sample, "contain", 0, p)).toBeNull();
  });
});
