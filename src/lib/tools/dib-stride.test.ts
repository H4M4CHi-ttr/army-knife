import { describe, expect, it } from "vite-plus/test";
import { dibBitDepths, dibLayout } from "./dib-stride";
describe("minimum packed RGB DIB row layout", () => {
  it("separates final-byte bits from bytes after the packed row", () => {
    expect(dibLayout("5","3",4)).toEqual({packed:3n,tail:4n,pad:1n,stride:4n,total:12n});
    expect(dibLayout("5","3",24)).toEqual({packed:15n,tail:0n,pad:1n,stride:16n,total:48n});
    expect(dibLayout("7","2",4)).toEqual({packed:4n,tail:4n,pad:0n,stride:4n,total:8n});
  });
  it("matches an independent bit writer at every supported depth around DWORD boundaries", () => {
    for (const depth of dibBitDepths) for (let width=1; width <= 66; width++) {
      let bytes=0, usedBits=0;
      for (let x=0; x<width; x++) for (let i=0; i<depth; i++) {
        if (!usedBits) bytes++;
        usedBits++; if (usedBits===8) usedBits=0;
      }
      let stride=bytes; while (stride%4) stride++;
      expect(dibLayout(String(width),"7",depth)).toEqual({
        packed:BigInt(bytes),tail:BigInt(usedBits ? 8-usedBits : 0),pad:BigInt(stride-bytes),
        stride:BigInt(stride),total:BigInt(stride*7),
      });
    }
  });
  it("keeps a theoretical large payload exact without allocating it",()=>{
    expect(dibLayout("2147483647","2147483647",32)?.total).toBe(18446744056529682436n);
  });
  it("rejects invalid signed, fractional, Unicode, out-of-range and oversized inputs",()=>{
    for (const value of ["","0","-1","+1","1e2","2\n","１２","1.5"," 5","2147483648","00000000001"]) {
      expect(dibLayout(value,"1",8)).toBeNull();
      expect(dibLayout("1",value,8)).toBeNull();
    }
    for (const depth of [0,2,12,NaN]) expect(dibLayout("1","1",depth)).toBeNull();
  });
});
