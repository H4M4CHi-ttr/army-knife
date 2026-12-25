import { describe, expect, it } from "vite-plus/test";
import { cpuAffinity } from "./cpu-affinity";

describe("CPU affinity", () => {
  it.each([
    ["0", "0x1", 1], ["10", "0x400", 1], ["4", "0x10", 1],
    ["0-3,8,10-11", "0xd0f", 7], ["31-32", "0x180000000", 2],
    ["0,63-64", "0x18000000000000001", 3],
    ["255", "0x8" + "0".repeat(63), 1], ["0-255", "0x" + "f".repeat(64), 256],
  ] as const)("converts %s exactly", (list, hex, count) => {
    expect(cpuAffinity(list)).toEqual({ list, hex, count, output: hex });
    expect(cpuAffinity(hex)).toEqual({ list, hex, count, output: list });
  });
  it("normalizes overlaps, duplicates, adjacent ranges and padded hex", () => {
    expect(cpuAffinity("5,0-2,1-3,4,5-5")?.list).toBe("0-5");
    expect(cpuAffinity("0X003F")?.list).toBe("0-5");
    const alternating = cpuAffinity("0x" + "a".repeat(64))!;
    expect(cpuAffinity(alternating.list)?.hex).toBe(alternating.hex);
  });
  it("accepts its own long list after switching formats", () => {
    const hex = "0x" + "b6d".repeat(21) + "b";
    const list = cpuAffinity(hex)!.output;
    expect(list.length).toBe(609);
    expect(cpuAffinity(list)?.output).toBe(hex);
    expect(cpuAffinity("1,".repeat(511) + "10")?.count).toBe(2);
  });
  it("rejects empty masks, partial, unsupported or out-of-range input", () => {
    for (const text of ["", "0x", "0x000", "ff", "0x1,2", "0x" + "1".repeat(65), "01", "-1", "1-",
      "1,", "1,,2", "0, 3", "1\n", "256", "0-256", "2-1", "0-8:2", "1,".repeat(512) + "2"])
      expect(cpuAffinity(text), text).toBeNull();
  });
});
