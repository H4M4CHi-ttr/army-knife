import { describe, expect, it } from "vite-plus/test";
import { mipLayout } from "./mipmap";

describe("2D mip payload", () => {
  it("rounds each compressed level to whole 4×4 blocks, including the tail", () => {
    expect(mipLayout("12", "8", "BC1")).toEqual({
      levels: [{width:12,height:8,bytes:48},{width:6,height:4,bytes:16},{width:3,height:2,bytes:8},{width:1,height:1,bytes:8}],
      total:80,
    });
    expect(mipLayout("12","8","BC3")?.total).toBe(160);
    expect(mipLayout("12","8","RGBA8")?.total).toBe(508);
  });
  it("floors odd dimensions independently; never halves a side below 1", () => {
    expect(mipLayout("1", "9", "BC1")?.levels.map(l=>[l.width,l.height,l.bytes])).toEqual([[1,9,24],[1,4,8],[1,2,8],[1,1,8]]);
    expect(mipLayout("7","5","RGBA8")?.total).toBe(168);
    expect(mipLayout("1","1","BC3")?.total).toBe(16);
  });
  it("accepts bounded decimals and stays exact at the upper bound", () => {
    expect(mipLayout("65536","65536","RGBA8")?.total).toBe(22906492244);
    expect(mipLayout("00001","4","RGBA8")?.total).toBe(28);
    for (const value of ["", "0", "65537", "000001", "-1", "1e2", " 4", "4\n", "2.5"]) {
      expect(mipLayout(value,"1","BC1")).toBeNull();
      expect(mipLayout("1",value,"BC1")).toBeNull();
    }
  });
});
