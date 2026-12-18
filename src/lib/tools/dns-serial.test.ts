import { describe, expect, it } from "vite-plus/test";
import { compareSerial, parseSerial } from "./dns-serial";

describe("DNS SOA serial arithmetic", () => {
  it.each([
    ["0", "0000000000", 0, "same"],
    ["4294967294", "1", 3, "newer"],
    ["4294967295", "0", 1, "newer"],
    ["0", "4294967295", 4294967295, "older"],
    ["0", "2147483647", 2147483647, "newer"],
    ["0", "2147483648", 2147483648, "undefined"],
    ["2147483648", "0", 2147483648, "undefined"],
    ["0", "2147483649", 2147483649, "older"],
  ] as const)("compares %s with %s", (a, b, distance, order) => {
    expect(compareSerial(a, b)).toMatchObject({ distance, order });
  });

  it.each(["", "1\n2", "1 ", "-1", "+1", "1.0", "0xff", "1e3", "１２", "00000000000", "4294967296"])(
    "rejects %j in either field", value => {
      expect(parseSerial(value)).toBeNull();
      expect(compareSerial(value, "0")).toBeNull();
      expect(compareSerial("0", value)).toBeNull();
    },
  );

  it("covers exactly the newer values across the wrap boundary", () => {
    for (const a of ["0", "2147483648", "2147483649", "4294967294", "4294967295"]) {
      const ranges = compareSerial(a, "0")!.ranges;
      expect(ranges.reduce((sum, [lo, hi]) => sum + hi - lo + 1, 0)).toBe(2147483647);
      for (const [lo, hi] of ranges) {
        expect(lo).toBeLessThanOrEqual(hi);
        for (const n of [lo, hi]) expect(compareSerial(a, String(n))?.order).toBe("newer");
      }
    }
  });
});
