import { describe, expect, it } from "vite-plus/test";
import { atlasSample, inspectAtlasBleed } from "./atlas-bleed";

describe("atlas bleed footprint", () => {
  it("distinguishes one-pixel offsets and reports the first shortage", () => {
    const shifted = inspectAtlasBleed(atlasSample)!;
    expect(shifted.firstIssue?.level).toBe(2);
    expect(shifted.levels[2]).toMatchObject({
      required: { left: 3, top: 4, right: 5, bottom: 4 },
      missing: { left: 0, top: 0, right: 1, bottom: 0 }, status: "short",
    });
    const aligned = inspectAtlasBleed({ ...atlasSample, x: "18" })!;
    expect(aligned.levels[2].required).toEqual({ left: 2, top: 4, right: 2, bottom: 4 });
    expect(aligned.firstIssue).toBeNull();
    expect(inspectAtlasBleed({ ...atlasSample, maxLevel: "3" })?.levels[3].required)
      .toEqual({ left: 11, top: 8, right: 5, bottom: 8 });
  });
  it("uses only positive taps at mip texel centers; includes level zero", () => {
    const r = inspectAtlasBleed({ ...atlasSample, x: "18", y: "18", spriteWidth: "4", spriteHeight: "4" })!;
    expect(r.levels[0].required).toEqual({ left: 1, top: 1, right: 1, bottom: 1 });
    expect(r.levels[2].required).toEqual({ left: 2, top: 2, right: 2, bottom: 2 });
    const none = inspectAtlasBleed({ ...atlasSample, left: "0", top: "0", right: "0", bottom: "0", maxLevel: "0" })!;
    expect(none.firstIssue?.level).toBe(0);
  });
  it("separates the atlas boundary from insufficient content padding", () => {
    const r = inspectAtlasBleed({ ...atlasSample, x: "0", left: "0", maxLevel: "0" })!;
    expect(r.levels[0]).toMatchObject({ status: "outside", missing: { left: 1 } });
    expect(r.bounds.x0).toBe(-1);
    const rectangular = inspectAtlasBleed({
      ...atlasSample, width: "32", height: "64", x: "4", spriteWidth: "8", maxLevel: "5",
    })!;
    expect(rectangular.levels.length).toBe(6);
    expect(rectangular.levels.at(-1)?.status).toBe("outside");
  });
  it("rejects unsupported dimensions, geometry, padding, and mip chains", () => {
    for (const patch of [
      { width: "63" }, { width: "0" }, { width: "65536" }, { width: "000064" },
      { x: "-1" }, { x: "62" }, { y: "1", top: "2" }, { spriteWidth: "0" },
      { spriteHeight: "1e1" }, { right: "30" }, { maxLevel: "7" }, { maxLevel: "2\n" },
      { left: "+1" }, { left: "１" }, { width: "16" },
    ]) expect(inspectAtlasBleed({ ...atlasSample, ...patch })).toBeNull();
  });
  it("matches positive-weight source support from independently enumerated mip centers", () => {
    // On a 16px axis the weight of a center is positive iff its distance
    // from the sample is strictly less than one mip pixel. Include phantom
    // centers beyond the texture to preserve addressing as an independent gate.
    for (let lo = 0; lo < 16; lo++) for (let hi = lo + 1; hi <= 16; hi++) {
      const levels = inspectAtlasBleed({
        width: "16", height: "16", x: String(lo), y: String(lo),
        spriteWidth: String(hi - lo), spriteHeight: String(hi - lo), maxLevel: "4",
        left: "0", top: "0", right: "0", bottom: "0",
      })!.levels;
      for (const row of levels) {
        const s = 2 ** row.level;
        const blocks = new Set<number>();
        for (let q = 16 * lo; q <= 16 * hi; q++) for (let j = -1; j <= 16 / s; j++) {
          const center = (j + 0.5) * s;
          if (Math.abs(q / 16 - center) < s) blocks.add(j);
        }
        const lower = Math.min(...blocks) * s, upper = (Math.max(...blocks) + 1) * s;
        expect(row.required).toEqual({ left: lo - lower, top: lo - lower, right: upper - hi, bottom: upper - hi });
        expect(row.status === "outside").toBe(lower < 0 || upper > 16);
      }
    }
  });
  it("has bounded exact results for the largest supported atlas", () => {
    const r = inspectAtlasBleed({
      width: "32768", height: "32768", x: "16384", y: "16384",
      spriteWidth: "1", spriteHeight: "1", maxLevel: "15", left: "0", top: "0", right: "0", bottom: "0",
    })!;
    expect(r.levels).toHaveLength(16);
    expect(r.levels[15].required).toEqual({ left: 16384, top: 16384, right: 49151, bottom: 49151 });
  });
});
