import { describe, expect, it } from "vite-plus/test";
import { containerBits, locatePcmByte } from "./pcm-offset";

describe("interleaved PCM payload offsets", () => {
  it("locates every byte by comparison with a sequential writer", () => {
    for (const bits of containerBits) for (const channels of [1, 2, 6, 64]) {
      let offset = 0;
      for (let frame = 0; frame < 3; frame++) {
        const start = offset;
        for (let channel = 1; channel <= channels; channel++) for (let byte = 0; byte < bits/8; byte++) {
          expect(locatePcmByte(String(offset++), String(channels), bits)).toEqual({
            frame: BigInt(frame), channel: BigInt(channel), sampleByte: BigInt(byte),
            frameBytes: BigInt(channels*bits/8), start: BigInt(start), end: BigInt(start+channels*bits/8),
          });
        }
      }
    }
  });
  it("distinguishes packed 24 from 24-in-32 at the same offset", () => {
    expect(locatePcmByte("11", "2", 24)).toMatchObject({ frame:1n, channel:2n, sampleByte:2n, start:6n, end:12n });
    expect(locatePcmByte("11", "2", 32)).toMatchObject({ frame:1n, channel:1n, sampleByte:3n, start:8n, end:16n });
  });
  it("keeps 20-digit offsets exact and rejects non-decimal or unsupported formats", () => {
    expect(locatePcmByte("99999999999999999999", "1", 8)?.end).toBe(100000000000000000000n);
    for (const offset of ["", "-1", "+3", "0\n", "1.5", "１２", "0x10", "1".repeat(21)])
      expect(locatePcmByte(offset, "2", 16)).toBeNull();
    for (const channels of ["", "0", "65", "2\n", "1e1", "2.5"])
      expect(locatePcmByte("0", channels, 16)).toBeNull();
    expect(locatePcmByte("0", "2", 20)).toBeNull();
  });
});
