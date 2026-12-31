import { describe, expect, it } from "vite-plus/test";
import { locateSprite, spriteSample } from "./sprite-grid";

describe("regular sprite sheets", () => {
  it("locates an interior frame and counts no trailing gap", () => {
    expect(locateSprite(spriteSample)).toMatchObject({ columns: 4, rows: 2, total: 8, rect: { x: 19, y: 19, w: 16, h: 16 } });
    expect(locateSprite({ ...spriteSample, width: "70" })?.columns).toBe(3);
    expect(locateSprite({ ...spriteSample, index: "8" })?.rect).toBeNull();
  });
  it("agrees with independent row-by-row placement for non-square sheets, tiles and empty grids", () => {
    for (const width of [1, 4, 12, 17]) for (const height of [1, 8, 11])
      for (const margin of [0, 1, 4]) for (const gap of [0, 1, 2]) {
        const frames = [];
        for (let y = margin; y + 3 <= height - margin; y += 3 + gap)
          for (let x = margin; x + 2 <= width - margin; x += 2 + gap) frames.push({ x, y, w: 2, h: 3 });
        for (let i = 0; i <= frames.length; i++) {
          const r = locateSprite({ width: String(width), height: String(height), tileWidth: "2", tileHeight: "3", margin: String(margin), gap: String(gap), index: String(i) });
          expect(r?.total).toBe(frames.length);
          expect(r?.rect).toEqual(frames[i] ?? null);
        }
      }
  });
  it("handles a full 65535² sheet without building a grid, and rejects invalid inputs", () => {
    const max = { width: "65535", height: "65535", tileWidth: "1", tileHeight: "1", margin: "0", gap: "0", index: "4294836224" };
    expect(locateSprite(max)).toMatchObject({ total: 4294836225, rect: { x: 65534, y: 65534, w: 1, h: 1 } });
    for (const n of ["", " ", "3\n", "１", ".1", "1e3", "+1", "-1", "65536", "000001", "0"])
      expect(locateSprite({ ...spriteSample, width: n })).toBeNull();
    expect(locateSprite({ ...spriteSample, index: "4294967296" })).toBeNull();
  });
});
