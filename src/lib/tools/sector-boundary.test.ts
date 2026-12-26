import { describe, expect, it } from "vite-plus/test";
import { sectorBoundary } from "./sector-boundary";
describe("sector boundary", () => {
  it("uses a positive offset within physical sector zero (Microsoft descriptor)", () => {
    expect(sectorBoundary("512e", "0", "4096", "1536")).toEqual({range:"[0, 4096) B", span:"0 … 1", touched:2n, full:0n, partial:2n});
    expect(sectorBoundary("512e", "5", "4096", "1536")).toEqual({range:"[2560, 6656) B", span:"1", touched:1n, full:1n, partial:0n});
    expect(sectorBoundary("512e", "2048", "4096", "1536")?.partial).toBe(2n);
  });
  it("compares with enumerated intersections, including empty and single-sector ranges", () => {
    for (const bias of [0,512,1536,3584]) for (let lba=0;lba<12;lba++) for (const length of [0,1,511,512,513,4095,4096,4097,9216]) {
      const begin=lba*512+bias, end=begin+length;
      const covered = Array.from({length:6},(_,i)=>Math.min(end,(i+1)*4096)-Math.max(begin,i*4096)).filter(n=>n>0);
      const full=covered.filter(n=>n===4096).length;
      expect(sectorBoundary("512e",String(lba),String(length),String(bias))).toMatchObject({touched:BigInt(covered.length),full:BigInt(full),partial:BigInt(covered.length-full)});
    }
  });
  it("distinguishes missing alignment, zero-length and invalid input", () => {
    expect(sectorBoundary("512e","7","0","")).toMatchObject({touched:0n, full:0n, partial:0n});
    expect(sectorBoundary("512e","7","1","")).toMatchObject({touched:null,full:null,partial:null});
    for (const s of ["1","4096","-512"," ","1e3","0\n"]) expect(sectorBoundary("512e","0","8",s)).toBeNull();
    for (const s of ["", "0x10", "1.1", "0\n", "1".repeat(21)]) {
      expect(sectorBoundary("512n",s,"1","0")).toBeNull();
      expect(sectorBoundary("4Kn","0",s,"0")).toBeNull();
    }
    expect(sectorBoundary("4Kn","9007199254740993","1","0")?.range).toBe("[36893488147419107328, 36893488147419107329) B");
  });
});
